import bcrypt from 'bcryptjs';
import type { FastifyInstance } from 'fastify';
import { nanoid } from 'nanoid';
import { z } from 'zod';
import { getAuthenticatedUser, requireAuth } from '../../middleware/auth.js';
import { store } from '../../plugins/store.js';
import {
  celebrationUpdateSchema,
  normalizeSlug,
  PLANS,
  RESERVED_SLUGS,
} from '../../schemas/celebration.js';
import type { CelebrationRecord } from '../../types/models.js';

const createCelebrationSchema = z.object({
  category: z.string().default('birthday'),
  templateId: z.string().default('birthday-dreamy'),
  experienceMode: z.enum(['screens', 'landing', 'scroll']).optional(),
  title: z.string().trim().min(1).max(140).optional(),
  recipientName: z.string().trim().min(1).max(100).optional(),
  themeTokens: z
    .object({
      primary: z.string().optional(),
      secondary: z.string().optional(),
      background: z.string().optional(),
      text: z.string().optional(),
      mutedText: z.string().optional(),
    })
    .optional(),
});

function toPublicCelebration(c: CelebrationRecord) {
  return {
    id: c.id,
    slug: c.slug,
    category: c.category,
    templateId: c.templateId,
    templateVersion: c.templateVersion,
    status: c.status,
    visibility: c.visibility,
    recipient: c.recipient,
    sender: c.sender,
    eventDetails: c.eventDetails,
    content: c.content,
    theme: c.theme,
    music: c.music,
    layout: c.layout,
    effects: c.effects,
    media: c.media,
    settings: {
      passwordProtected: c.settings.passwordProtected,
      allowDownload: c.settings.allowDownload,
      allowWishes: c.settings.allowWishes,
      allowReactions: c.settings.allowReactions,
      expiresAt: c.settings.expiresAt,
      imageLimit: c.settings.imageLimit,
    },
    visitorWishes: c.visitorWishes,
    reactions: c.reactions,
    viewCount: c.viewCount,
    publishedAt: c.publishedAt,
  };
}

function generateUniqueSlug(base: string): string {
  const normalized = normalizeSlug(base) || `celebration-${nanoid(6).toLowerCase()}`;
  let candidate = normalized;
  let counter = 1;
  while (
    RESERVED_SLUGS.has(candidate) ||
    store.db.celebrations.some((c) => c.slug === candidate)
  ) {
    candidate = `${normalized}-${counter++}`;
  }
  return candidate;
}

export async function celebrationRoutes(app: FastifyInstance): Promise<void> {
  // List creator's celebrations
  app.get('/api/v1/celebrations', { preHandler: [requireAuth] }, async (request, reply) => {
    const user = getAuthenticatedUser(request)!;
    const list = store.db.celebrations
      .filter((c) => c.userId === user.id)
      .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))
      .map((c) => ({
        ...c,
        settings: { ...c.settings, passwordHash: undefined },
      }));
    return reply.send({ success: true, data: list });
  });

  // Create draft
  app.post('/api/v1/celebrations', { preHandler: [requireAuth] }, async (request, reply) => {
    const user = getAuthenticatedUser(request)!;
    const plan = PLANS[user.planId];
    const userCount = store.db.celebrations.filter((c) => c.userId === user.id).length;

    if (userCount >= plan.maxCelebrations) {
      return reply.code(403).send({
        success: false,
        error: {
          code: 'PLAN_LIMIT_REACHED',
          message: `Your ${plan.name} plan allows up to ${plan.maxCelebrations} celebrations.`,
        },
      });
    }

    const parsed = createCelebrationSchema.safeParse(request.body ?? {});
    if (!parsed.success) {
      return reply.code(400).send({
        success: false,
        error: { code: 'VALIDATION_ERROR', message: 'Invalid celebration parameters.' },
      });
    }

    const template =
      store.db.templates.find((t) => t.id === parsed.data.templateId) ?? store.db.templates[0];

    if ((template.pricingTier === 'paid' || template.isPremium) && !plan.premiumTemplates) {
      return reply.code(403).send({
        success: false,
        error: { code: 'PREMIUM_REQUIRED', message: 'This paid template requires an upgraded plan.' },
      });
    }

    const now = new Date().toISOString();
    const recipientName = parsed.data.recipientName ?? 'Someone Special';
    const title = parsed.data.title ?? `Happy ${template.category === 'new-year' ? 'New Year' : 'Celebration'}, ${recipientName}!`;
    const slug = generateUniqueSlug(`${recipientName}-${template.category}-${nanoid(4)}`);

    const record: CelebrationRecord = {
      id: `cel-${nanoid(10)}`,
      userId: user.id,
      slug,
      category: (parsed.data.category as CelebrationRecord['category']) || template.category,
      templateId: template.id,
      templateVersion: template.version,
      status: 'draft',
      visibility: 'unlisted',
      recipient: {
        name: recipientName,
        displayName: recipientName,
        relationship: 'Friend',
        language: 'English',
      },
      sender: {
        name: user.name,
      },
      ...(template.isInvitation
        ? {
            eventDetails: {
              eventTime: '6:30 PM onwards',
              venueName: 'The Grand Rosewood Lawn',
              venueAddress: '14 Heritage Avenue, Garden District',
              dressCode: 'Festive & Elegant',
              rsvpEnabled: true,
            },
          }
        : {}),
      content: {
        title,
        introduction: 'A little surprise crafted just for you.',
        message: 'Wishing you endless joy, laughter, and unforgettable memories.',
        quotes: ['Every moment worth celebrating is even brighter with you.'],
        closingMessage: `With warm wishes, ${user.name}`,
        hiddenSurpriseMessage: 'You are truly appreciated more than words can say!',
      },
      theme: {
        id: template.themeId,
        tokens: { ...template.defaultTokens, ...(parsed.data.themeTokens ?? {}) },
        typography: { heading: 'display', body: 'sans' },
        borderRadius: 'rounded',
        cardStyle: 'glass',
      },
      music: {
        enabled: true,
        trackId: 'track-birthday-joy',
        volume: 0.5,
        loop: true,
        fadeIn: true,
      },
      layout: {
        ...JSON.parse(JSON.stringify(template.defaultLayout)),
        ...(parsed.data.experienceMode ? { experienceMode: parsed.data.experienceMode } : {}),
      },
      effects: JSON.parse(JSON.stringify(template.defaultEffects)),
      media: [],
      settings: {
        passwordProtected: false,
        allowDownload: false,
        allowWishes: true,
        allowReactions: true,
        expiresAt: null,
        scheduledAt: null,
        imageLimit: Math.min(5, plan.maxImagesPerCelebration),
      },
      visitorWishes: [],
      reactions: { '🎉': 0, '❤️': 0, '✨': 0 },
      viewCount: 0,
      publishedAt: null,
      createdAt: now,
      updatedAt: now,
    };

    store.db.celebrations.push(record);
    store.save();

    return reply.code(201).send({ success: true, data: record });
  });

  // Get own celebration
  app.get('/api/v1/celebrations/:id', { preHandler: [requireAuth] }, async (request, reply) => {
    const user = getAuthenticatedUser(request)!;
    const { id } = request.params as { id: string };
    const cel = store.db.celebrations.find((c) => c.id === id);

    if (!cel) {
      return reply.code(404).send({ success: false, error: { code: 'NOT_FOUND', message: 'Celebration not found.' } });
    }
    if (cel.userId !== user.id && user.role !== 'admin') {
      return reply.code(403).send({ success: false, error: { code: 'FORBIDDEN', message: 'Access denied.' } });
    }

    return reply.send({
      success: true,
      data: { ...cel, settings: { ...cel.settings, passwordHash: undefined } },
    });
  });

  // Update draft
  app.patch('/api/v1/celebrations/:id', { preHandler: [requireAuth] }, async (request, reply) => {
    const user = getAuthenticatedUser(request)!;
    const plan = PLANS[user.planId];
    const { id } = request.params as { id: string };
    const cel = store.db.celebrations.find((c) => c.id === id);

    if (!cel) {
      return reply.code(404).send({ success: false, error: { code: 'NOT_FOUND', message: 'Celebration not found.' } });
    }
    if (cel.userId !== user.id && user.role !== 'admin') {
      return reply.code(403).send({ success: false, error: { code: 'FORBIDDEN', message: 'Access denied.' } });
    }

    const parsed = celebrationUpdateSchema.safeParse(request.body);
    if (!parsed.success) {
      return reply.code(400).send({
        success: false,
        error: { code: 'VALIDATION_ERROR', message: 'Invalid celebration data.', details: parsed.error.flatten() },
      });
    }

    const data = parsed.data;

    if (data.slug && data.slug !== cel.slug) {
      const normalized = normalizeSlug(data.slug);
      if (normalized.length < 3 || RESERVED_SLUGS.has(normalized)) {
        return reply.code(400).send({
          success: false,
          error: { code: 'INVALID_SLUG', message: 'This URL slug is reserved or invalid.' },
        });
      }
      const conflict = store.db.celebrations.some((c) => c.slug === normalized && c.id !== cel.id);
      if (conflict) {
        return reply.code(409).send({
          success: false,
          error: { code: 'SLUG_TAKEN', message: 'This URL slug is already in use.' },
        });
      }
      store.invalidateCache(`public:${cel.slug}`);
      cel.slug = normalized;
    }

    if (data.category) cel.category = data.category;
    if (data.templateId) {
      const tpl = store.db.templates.find((t) => t.id === data.templateId);
      if (!tpl) {
        return reply.code(400).send({ success: false, error: { code: 'INVALID_TEMPLATE', message: 'Unknown template.' } });
      }
      if ((tpl.pricingTier === 'paid' || tpl.isPremium) && !plan.premiumTemplates) {
        return reply.code(403).send({
          success: false,
          error: { code: 'PREMIUM_REQUIRED', message: 'Upgrade your plan to use paid templates.' },
        });
      }
      cel.templateId = tpl.id;
      cel.templateVersion = tpl.version;
    }
    if (data.visibility) cel.visibility = data.visibility;
    if (data.recipient) cel.recipient = { ...cel.recipient, ...data.recipient };
    if (data.sender) cel.sender = { ...cel.sender, ...data.sender };
    if (data.eventDetails) cel.eventDetails = { ...cel.eventDetails, ...data.eventDetails };
    if (data.content) cel.content = { ...cel.content, ...data.content };
    if (data.theme) {
      cel.theme = {
        ...cel.theme,
        ...data.theme,
        tokens: { ...cel.theme.tokens, ...data.theme.tokens },
        typography: { ...cel.theme.typography, ...data.theme.typography },
      };
    }
    if (data.music) cel.music = { ...cel.music, ...data.music };
    const activeTpl = store.db.templates.find((t) => t.id === cel.templateId);
    const isSemiLocked = activeTpl?.pricingTier === 'semi' && !plan.allowSemiAiAndCarousel;

    if (data.layout) {
      if (isSemiLocked && data.layout.carouselMode && data.layout.carouselMode !== cel.layout.carouselMode) {
        return reply.code(403).send({
          success: false,
          error: {
            code: 'SEMI_CAROUSEL_LOCKED',
            message: 'Carousel customization on Semi templates requires a Pro plan.',
          },
        });
      }
      cel.layout = {
        ...cel.layout,
        ...data.layout,
        sections: data.layout.sections ?? cel.layout.sections,
      };
    }
    if (data.effects) cel.effects = { ...cel.effects, ...data.effects };
    if (data.media) {
      if (isSemiLocked && data.media.length > 1) {
        return reply.code(403).send({
          success: false,
          error: {
            code: 'SEMI_CAROUSEL_LOCKED',
            message: 'Multi-photo Carousel on Semi templates requires a Pro plan. Free tier supports 1 hero photo.',
          },
        });
      }
      if (data.media.length > plan.maxImagesPerCelebration) {
        return reply.code(403).send({
          success: false,
          error: {
            code: 'IMAGE_LIMIT_EXCEEDED',
            message: `Your plan supports up to ${plan.maxImagesPerCelebration} images per celebration.`,
          },
        });
      }
      cel.media = data.media;
    }
    if (data.settings) {
      if (data.settings.passwordProtected && !plan.allowPasswordProtection) {
        return reply.code(403).send({
          success: false,
          error: { code: 'PREMIUM_REQUIRED', message: 'Password protection requires Single or Creator plan.' },
        });
      }
      if (data.settings.password) {
        cel.settings.passwordHash = bcrypt.hashSync(data.settings.password, 10);
      }
      cel.settings = {
        ...cel.settings,
        passwordProtected: data.settings.passwordProtected,
        allowDownload: data.settings.allowDownload,
        allowWishes: data.settings.allowWishes,
        allowReactions: data.settings.allowReactions,
        expiresAt: data.settings.expiresAt ?? cel.settings.expiresAt,
        scheduledAt: data.settings.scheduledAt ?? cel.settings.scheduledAt,
        imageLimit: Math.min(data.settings.imageLimit, plan.maxImagesPerCelebration),
      };
    }

    cel.updatedAt = new Date().toISOString();
    store.save();
    store.invalidateCache(`public:${cel.slug}`);

    return reply.send({
      success: true,
      data: { ...cel, settings: { ...cel.settings, passwordHash: undefined } },
    });
  });

  // Delete celebration
  app.delete('/api/v1/celebrations/:id', { preHandler: [requireAuth] }, async (request, reply) => {
    const user = getAuthenticatedUser(request)!;
    const { id } = request.params as { id: string };
    const idx = store.db.celebrations.findIndex((c) => c.id === id);

    if (idx === -1) {
      return reply.code(404).send({ success: false, error: { code: 'NOT_FOUND', message: 'Celebration not found.' } });
    }
    const cel = store.db.celebrations[idx];
    if (cel.userId !== user.id && user.role !== 'admin') {
      return reply.code(403).send({ success: false, error: { code: 'FORBIDDEN', message: 'Access denied.' } });
    }

    store.invalidateCache(`public:${cel.slug}`);
    store.db.celebrations.splice(idx, 1);
    store.save();

    return reply.send({ success: true, data: { deleted: true } });
  });

  // Publish
  app.post('/api/v1/celebrations/:id/publish', { preHandler: [requireAuth] }, async (request, reply) => {
    const user = getAuthenticatedUser(request)!;
    const { id } = request.params as { id: string };
    const cel = store.db.celebrations.find((c) => c.id === id);

    if (!cel) return reply.code(404).send({ success: false, error: { code: 'NOT_FOUND', message: 'Not found.' } });
    if (cel.userId !== user.id && user.role !== 'admin') {
      return reply.code(403).send({ success: false, error: { code: 'FORBIDDEN', message: 'Access denied.' } });
    }

    cel.status = 'published';
    cel.publishedAt = cel.publishedAt ?? new Date().toISOString();
    cel.updatedAt = new Date().toISOString();
    store.save();
    store.invalidateCache(`public:${cel.slug}`);

    return reply.send({
      success: true,
      data: { ...cel, settings: { ...cel.settings, passwordHash: undefined } },
    });
  });

  // Unpublish
  app.post('/api/v1/celebrations/:id/unpublish', { preHandler: [requireAuth] }, async (request, reply) => {
    const user = getAuthenticatedUser(request)!;
    const { id } = request.params as { id: string };
    const cel = store.db.celebrations.find((c) => c.id === id);

    if (!cel) return reply.code(404).send({ success: false, error: { code: 'NOT_FOUND', message: 'Not found.' } });
    if (cel.userId !== user.id && user.role !== 'admin') {
      return reply.code(403).send({ success: false, error: { code: 'FORBIDDEN', message: 'Access denied.' } });
    }

    cel.status = 'unpublished';
    cel.updatedAt = new Date().toISOString();
    store.save();
    store.invalidateCache(`public:${cel.slug}`);

    return reply.send({
      success: true,
      data: { ...cel, settings: { ...cel.settings, passwordHash: undefined } },
    });
  });

  // Duplicate
  app.post('/api/v1/celebrations/:id/duplicate', { preHandler: [requireAuth] }, async (request, reply) => {
    const user = getAuthenticatedUser(request)!;
    const plan = PLANS[user.planId];
    const userCount = store.db.celebrations.filter((c) => c.userId === user.id).length;
    if (userCount >= plan.maxCelebrations) {
      return reply.code(403).send({
        success: false,
        error: { code: 'PLAN_LIMIT_REACHED', message: 'Plan celebration limit reached.' },
      });
    }

    const { id } = request.params as { id: string };
    const source = store.db.celebrations.find((c) => c.id === id);
    if (!source) return reply.code(404).send({ success: false, error: { code: 'NOT_FOUND', message: 'Not found.' } });
    if (source.userId !== user.id && user.role !== 'admin') {
      return reply.code(403).send({ success: false, error: { code: 'FORBIDDEN', message: 'Access denied.' } });
    }

    const now = new Date().toISOString();
    const copy: CelebrationRecord = {
      ...JSON.parse(JSON.stringify(source)),
      id: `cel-${nanoid(10)}`,
      slug: generateUniqueSlug(`${source.slug}-copy`),
      status: 'draft',
      viewCount: 0,
      visitorWishes: [],
      publishedAt: null,
      createdAt: now,
      updatedAt: now,
    };
    copy.content.title = `${source.content.title} (Copy)`;

    store.db.celebrations.push(copy);
    store.save();

    return reply.code(201).send({ success: true, data: copy });
  });

  // Public celebration fetch by slug
  app.get('/api/v1/public/celebrations/:slug', async (request, reply) => {
    const { slug } = request.params as { slug: string };
    const normalized = normalizeSlug(slug);

    const cached = store.getCache<CelebrationRecord>(`public:${normalized}`);
    const cel = cached ?? store.db.celebrations.find((c) => c.slug === normalized);

    if (!cel || cel.status !== 'published') {
      return reply.code(404).send({
        success: false,
        error: { code: 'NOT_FOUND', message: 'This celebration is not available or has been unpublished.' },
      });
    }

    if (cel.settings.expiresAt && new Date(cel.settings.expiresAt).getTime() < Date.now()) {
      return reply.code(410).send({
        success: false,
        error: { code: 'EXPIRED', message: 'This celebration link has expired.' },
      });
    }

    if (!cached) {
      store.setCache(`public:${normalized}`, cel, 30_000);
    }

    if (cel.settings.passwordProtected && cel.settings.passwordHash) {
      return reply.send({
        success: true,
        data: {
          requiresPassword: true,
          slug: cel.slug,
          content: { title: cel.content.title },
          theme: cel.theme,
        },
      });
    }

    cel.viewCount += 1;
    store.save();

    return reply.send({ success: true, data: toPublicCelebration(cel) });
  });

  // Verify password for password-protected celebration
  app.post('/api/v1/public/celebrations/:slug/verify-password', async (request, reply) => {
    const { slug } = request.params as { slug: string };
    const { password } = (request.body ?? {}) as { password?: string };
    const cel = store.db.celebrations.find((c) => c.slug === normalizeSlug(slug) && c.status === 'published');

    if (!cel) {
      return reply.code(404).send({ success: false, error: { code: 'NOT_FOUND', message: 'Not found.' } });
    }
    if (!cel.settings.passwordHash || !password || !bcrypt.compareSync(password, cel.settings.passwordHash)) {
      return reply.code(401).send({ success: false, error: { code: 'WRONG_PASSWORD', message: 'Incorrect password.' } });
    }

    cel.viewCount += 1;
    store.save();
    return reply.send({ success: true, data: toPublicCelebration(cel) });
  });

  // Visitor wish submission
  app.post('/api/v1/public/celebrations/:slug/wishes', async (request, reply) => {
    const { slug } = request.params as { slug: string };
    const wishSchema = z.object({
      author: z.string().trim().min(1).max(60),
      message: z.string().trim().min(1).max(400),
    });
    const parsed = wishSchema.safeParse(request.body);
    if (!parsed.success) {
      return reply.code(400).send({ success: false, error: { code: 'VALIDATION_ERROR', message: 'Invalid wish.' } });
    }

    const cel = store.db.celebrations.find((c) => c.slug === normalizeSlug(slug) && c.status === 'published');
    if (!cel || !cel.settings.allowWishes) {
      return reply.code(403).send({ success: false, error: { code: 'FORBIDDEN', message: 'Wishes are disabled.' } });
    }

    const wish = {
      id: `wish-${nanoid(8)}`,
      author: parsed.data.author,
      message: parsed.data.message,
      createdAt: new Date().toISOString(),
    };
    cel.visitorWishes.unshift(wish);
    cel.visitorWishes = cel.visitorWishes.slice(0, 50);
    store.save();
    store.invalidateCache(`public:${cel.slug}`);

    return reply.code(201).send({ success: true, data: wish });
  });

  // Visitor reaction
  app.post('/api/v1/public/celebrations/:slug/reactions', async (request, reply) => {
    const { slug } = request.params as { slug: string };
    const { emoji } = (request.body ?? {}) as { emoji?: string };
    const allowed = new Set(['🎉', '❤️', '🎂', '✨', '🎆', '🥂', '🥳']);
    if (!emoji || !allowed.has(emoji)) {
      return reply.code(400).send({ success: false, error: { code: 'INVALID_EMOJI', message: 'Unsupported reaction.' } });
    }

    const cel = store.db.celebrations.find((c) => c.slug === normalizeSlug(slug) && c.status === 'published');
    if (!cel || !cel.settings.allowReactions) {
      return reply.code(403).send({ success: false, error: { code: 'FORBIDDEN', message: 'Reactions disabled.' } });
    }

    cel.reactions[emoji] = (cel.reactions[emoji] ?? 0) + 1;
    store.save();
    store.invalidateCache(`public:${cel.slug}`);

    return reply.send({ success: true, data: cel.reactions });
  });

  // Report public celebration
  app.post('/api/v1/public/celebrations/:slug/report', async (request, reply) => {
    const { slug } = request.params as { slug: string };
    const { reason } = (request.body ?? {}) as { reason?: string };
    const cel = store.db.celebrations.find((c) => c.slug === normalizeSlug(slug));
    if (!cel) {
      return reply.code(404).send({ success: false, error: { code: 'NOT_FOUND', message: 'Not found.' } });
    }
    store.db.reports.push({
      id: `rep-${nanoid(8)}`,
      celebrationId: cel.id,
      slug: cel.slug,
      reason: (reason ?? 'Inappropriate content').slice(0, 300),
      status: 'open',
      createdAt: new Date().toISOString(),
    });
    store.save();
    return reply.code(201).send({ success: true, data: { reported: true } });
  });
}
