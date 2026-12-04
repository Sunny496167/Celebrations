import type { FastifyInstance } from 'fastify';
import { nanoid } from 'nanoid';
import { z } from 'zod';
import { env } from '../../config/env.js';
import { getAuthenticatedUser, requireAuth } from '../../middleware/auth.js';
import { store } from '../../plugins/store.js';
import { PLANS } from '../../schemas/celebration.js';

const generateMessageSchema = z.object({
  category: z.string().default('birthday'),
  recipientName: z.string().trim().min(1).max(100),
  senderName: z.string().trim().max(100).default(''),
  relationship: z.string().trim().max(60).default('friend'),
  tone: z.string().trim().max(40).default('emotional'),
  language: z.string().trim().max(30).default('English'),
  contextNote: z.string().trim().max(300).optional(),
  templateId: z.string().trim().max(80).optional(),
});

const generateCaptionSchema = z.object({
  category: z.string().default('birthday'),
  recipientName: z.string().trim().min(1).max(100),
  tone: z.string().trim().max(40).default('warm'),
  hint: z.string().trim().max(200).optional(),
  templateId: z.string().trim().max(80).optional(),
});

interface AiGeneratedPackage {
  headline: string;
  introduction: string;
  message: string;
  quotes: string[];
  closingMessage: string;
}

const aiResponseSchema = z.object({
  headline: z.string().min(1).max(160),
  introduction: z.string().min(1).max(400),
  message: z.string().min(1).max(3000),
  quotes: z.array(z.string().min(1).max(280)).min(1).max(5),
  closingMessage: z.string().min(1).max(300),
});

function buildDeterministicContent(input: z.infer<typeof generateMessageSchema>): AiGeneratedPackage {
  const { category, recipientName, senderName, relationship, tone, contextNote } = input;
  const fromLine = senderName ? `With love, ${senderName}` : 'Warmest wishes';
  const catLabel = category.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());

  const toneBodies: Record<string, string> = {
    funny: `Another trip around the sun, ${recipientName}, and somehow you keep getting cooler (or at least better at pretending to be a responsible adult).${contextNote ? ` ${contextNote}.` : ''} Thanks for all the laughs, inside jokes, and unforgettable moments.`,
    romantic: `Every day feels brighter with you by my side, ${recipientName}.${contextNote ? ` ${contextNote}.` : ''} Thank you for your kindness, your laughter, and the quiet magic you bring into every moment we share.`,
    professional: `Wishing you a truly memorable ${catLabel}, ${recipientName}.${contextNote ? ` ${contextNote}.` : ''} Your dedication, warmth, and positive energy inspire everyone around you. Wishing you continued success and happiness.`,
    'short-and-sweet': `Happy ${catLabel}, ${recipientName}!${contextNote ? ` ${contextNote}.` : ''} Wishing you a day filled with smiles, joy, and your favorite people.`,
  };

  const defaultBody = `Today is all about celebrating you, ${recipientName}.${contextNote ? ` ${contextNote}.` : ''} As your ${relationship.toLowerCase()}, I am so grateful for every memory we have shared and every moment still ahead. May this chapter bring you peace, laughter, and everything you have been hoping for.`;

  return {
    headline:
      category === 'new-year'
        ? `Happy New Year, ${recipientName}!`
        : `Happy ${catLabel}, ${recipientName}!`,
    introduction: `A special celebration crafted to honor ${recipientName} today.`,
    message: toneBodies[tone.toLowerCase()] ?? defaultBody,
    quotes: [
      'The best moments in life are the ones we celebrate together.',
      'May your year ahead be filled with light, laughter, and bold dreams.',
      'Here is to making even more unforgettable memories.',
    ],
    closingMessage: fromLine,
  };
}

async function callGeminiIfConfigured(prompt: string): Promise<AiGeneratedPackage | null> {
  if (!env.geminiApiKey) return null;
  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 8000);
    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${encodeURIComponent(env.geminiApiKey)}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: controller.signal,
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: { responseMimeType: 'application/json' },
        }),
      }
    );
    clearTimeout(timeout);
    if (!res.ok) return null;
    const json = (await res.json()) as {
      candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
    };
    const text = json.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!text) return null;
    const parsed = aiResponseSchema.safeParse(JSON.parse(text));
    return parsed.success ? parsed.data : null;
  } catch {
    return null;
  }
}

export async function aiRoutes(app: FastifyInstance): Promise<void> {
  app.get('/api/v1/ai/usage', { preHandler: [requireAuth] }, async (request, reply) => {
    const user = getAuthenticatedUser(request)!;
    const plan = PLANS[user.planId];
    const todayPrefix = new Date().toISOString().slice(0, 10);
    const usedToday = store.db.aiUsage.filter(
      (u) => u.userId === user.id && u.createdAt.startsWith(todayPrefix)
    ).length;

    return reply.send({
      success: true,
      data: {
        usedToday,
        dailyLimit: plan.maxAiGenerationsPerDay,
        remaining: Math.max(0, plan.maxAiGenerationsPerDay - usedToday),
      },
    });
  });

  app.post('/api/v1/ai/generate-message', { preHandler: [requireAuth] }, async (request, reply) => {
    const user = getAuthenticatedUser(request)!;
    const plan = PLANS[user.planId];
    const todayPrefix = new Date().toISOString().slice(0, 10);
    const usedToday = store.db.aiUsage.filter(
      (u) => u.userId === user.id && u.createdAt.startsWith(todayPrefix)
    ).length;

    if (usedToday >= plan.maxAiGenerationsPerDay) {
      return reply.code(429).send({
        success: false,
        error: { code: 'AI_QUOTA_EXCEEDED', message: 'Daily AI generation limit reached.' },
      });
    }

    const parsed = generateMessageSchema.safeParse(request.body);
    if (!parsed.success) {
      return reply.code(400).send({
        success: false,
        error: { code: 'VALIDATION_ERROR', message: 'Invalid AI generation parameters.' },
      });
    }

    const d = parsed.data;
    if (d.templateId) {
      const tpl = store.db.templates.find((t) => t.id === d.templateId);
      if (tpl?.pricingTier === 'semi' && !plan.allowSemiAiAndCarousel) {
        return reply.code(403).send({
          success: false,
          error: {
            code: 'SEMI_AI_LOCKED',
            message: 'AI Wish & Invite generation on Semi templates requires a Pro plan.',
          },
        });
      }
    }
    const prompt = `Create personalized celebration content as JSON with keys: headline, introduction, message, quotes (array of 3 strings), closingMessage.
Celebration: ${d.category}
Recipient: ${d.recipientName}
Sender: ${d.senderName || 'A friend'}
Relationship: ${d.relationship}
Tone: ${d.tone}
Language: ${d.language}
Context: ${d.contextNote || 'None'}
Do not invent specific shared memories not supplied.`;

    let provider: 'gemini' | 'builtin' = 'builtin';
    let result = await callGeminiIfConfigured(prompt);
    if (result) {
      provider = 'gemini';
    } else {
      result = buildDeterministicContent(d);
    }

    store.db.aiUsage.push({
      id: `ai-${nanoid(8)}`,
      userId: user.id,
      action: 'message',
      provider,
      tokensEstimated: 240,
      createdAt: new Date().toISOString(),
    });
    store.save();

    return reply.send({
      success: true,
      data: { ...result, provider },
    });
  });

  app.post('/api/v1/ai/generate-caption', { preHandler: [requireAuth] }, async (request, reply) => {
    const user = getAuthenticatedUser(request)!;
    const plan = PLANS[user.planId];
    const parsed = generateCaptionSchema.safeParse(request.body);
    if (!parsed.success) {
      return reply.code(400).send({ success: false, error: { code: 'VALIDATION_ERROR', message: 'Invalid request.' } });
    }

    const { recipientName, category, hint, templateId } = parsed.data;
    if (templateId) {
      const tpl = store.db.templates.find((t) => t.id === templateId);
      if (tpl?.pricingTier === 'semi' && !plan.allowSemiAiAndCarousel) {
        return reply.code(403).send({
          success: false,
          error: {
            code: 'SEMI_AI_LOCKED',
            message: 'AI Caption generation on Semi templates requires a Pro plan.',
          },
        });
      }
    }
    const caption = hint
      ? `${hint} — a cherished ${category.replace(/-/g, ' ')} moment with ${recipientName}`
      : `One of our favorite memories celebrating ${recipientName}`;

    store.db.aiUsage.push({
      id: `ai-${nanoid(8)}`,
      userId: user.id,
      action: 'caption',
      provider: 'builtin',
      tokensEstimated: 40,
      createdAt: new Date().toISOString(),
    });
    store.save();

    return reply.send({ success: true, data: { caption } });
  });
}
