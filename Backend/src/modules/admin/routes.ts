import type { FastifyInstance } from 'fastify';
import { nanoid } from 'nanoid';
import { z } from 'zod';
import { requireAdmin } from '../../middleware/auth.js';
import { store } from '../../plugins/store.js';

const templateMutationSchema = z.object({
  name: z.string().trim().min(2).max(80),
  category: z.string().min(2).max(40),
  description: z.string().trim().max(240).default(''),
  isPremium: z.boolean().default(false),
  themeId: z.string().default('dreamy-pink'),
  primaryColor: z.string().default('#E879B9'),
  secondaryColor: z.string().default('#8B5CF6'),
  backgroundColor: z.string().default('#17152A'),
});

export async function adminRoutes(app: FastifyInstance): Promise<void> {
  app.get('/api/v1/admin/overview', { preHandler: [requireAdmin] }, async (_request, reply) => {
    const totalUsers = store.db.users.length;
    const totalCelebrations = store.db.celebrations.length;
    const publishedCelebrations = store.db.celebrations.filter((c) => c.status === 'published').length;
    const totalViews = store.db.celebrations.reduce((sum, c) => sum + c.viewCount, 0);
    const openReports = store.db.reports.filter((r) => r.status === 'open').length;
    const totalAiGenerations = store.db.aiUsage.length;

    return reply.send({
      success: true,
      data: {
        totalUsers,
        totalCelebrations,
        publishedCelebrations,
        totalViews,
        openReports,
        totalAiGenerations,
        templatesCount: store.db.templates.length,
        musicCount: store.db.music.length,
      },
    });
  });

  app.get('/api/v1/admin/users', { preHandler: [requireAdmin] }, async (_request, reply) => {
    const users = store.db.users.map((u) => ({
      id: u.id,
      name: u.name,
      email: u.email,
      role: u.role,
      planId: u.planId,
      suspended: !!u.suspended,
      createdAt: u.createdAt,
    }));
    return reply.send({ success: true, data: users });
  });

  app.patch('/api/v1/admin/users/:id/suspend', { preHandler: [requireAdmin] }, async (request, reply) => {
    const { id } = request.params as { id: string };
    const { suspended } = (request.body ?? {}) as { suspended?: boolean };
    const user = store.db.users.find((u) => u.id === id);
    if (!user) return reply.code(404).send({ success: false, error: { code: 'NOT_FOUND', message: 'User not found.' } });
    if (user.role === 'admin') {
      return reply.code(400).send({ success: false, error: { code: 'INVALID_ACTION', message: 'Cannot suspend admin.' } });
    }
    user.suspended = Boolean(suspended);
    user.updatedAt = new Date().toISOString();
    store.save();
    return reply.send({ success: true, data: { id: user.id, suspended: user.suspended } });
  });

  app.get('/api/v1/admin/reports', { preHandler: [requireAdmin] }, async (_request, reply) => {
    return reply.send({ success: true, data: store.db.reports });
  });

  app.post('/api/v1/admin/reports/:id/resolve', { preHandler: [requireAdmin] }, async (request, reply) => {
    const { id } = request.params as { id: string };
    const { action } = (request.body ?? {}) as { action?: 'unpublish' | 'dismiss' };
    const report = store.db.reports.find((r) => r.id === id);
    if (!report) return reply.code(404).send({ success: false, error: { code: 'NOT_FOUND', message: 'Not found.' } });

    if (action === 'unpublish') {
      const cel = store.db.celebrations.find((c) => c.id === report.celebrationId);
      if (cel) {
        cel.status = 'unpublished';
        store.invalidateCache(`public:${cel.slug}`);
      }
      report.status = 'resolved';
    } else {
      report.status = 'dismissed';
    }
    store.save();
    return reply.send({ success: true, data: report });
  });

  app.get('/api/v1/admin/templates', { preHandler: [requireAdmin] }, async (_request, reply) => {
    return reply.send({ success: true, data: store.db.templates });
  });

  app.post('/api/v1/admin/templates', { preHandler: [requireAdmin] }, async (request, reply) => {
    const parsed = templateMutationSchema.safeParse(request.body);
    if (!parsed.success) {
      return reply.code(400).send({ success: false, error: { code: 'VALIDATION_ERROR', message: 'Invalid template.' } });
    }
    const now = new Date().toISOString();
    const baseTpl = store.db.templates[0];
    const tpl = {
      ...JSON.parse(JSON.stringify(baseTpl)),
      id: `${parsed.data.category}-${nanoid(5).toLowerCase()}`,
      name: parsed.data.name,
      category: parsed.data.category,
      description: parsed.data.description,
      version: 1,
      isPremium: parsed.data.isPremium,
      status: 'published' as const,
      themeId: parsed.data.themeId,
      defaultTokens: {
        primary: parsed.data.primaryColor,
        secondary: parsed.data.secondaryColor,
        background: parsed.data.backgroundColor,
        text: '#FFFFFF',
        mutedText: '#CBD5E1',
      },
      createdAt: now,
      updatedAt: now,
    };
    store.db.templates.push(tpl);
    store.save();
    return reply.code(201).send({ success: true, data: tpl });
  });

  app.patch('/api/v1/admin/templates/:id/status', { preHandler: [requireAdmin] }, async (request, reply) => {
    const { id } = request.params as { id: string };
    const { status } = (request.body ?? {}) as { status?: 'published' | 'retired' };
    const tpl = store.db.templates.find((t) => t.id === id);
    if (!tpl) return reply.code(404).send({ success: false, error: { code: 'NOT_FOUND', message: 'Not found.' } });
    tpl.status = status === 'retired' ? 'retired' : 'published';
    tpl.updatedAt = new Date().toISOString();
    store.save();
    return reply.send({ success: true, data: tpl });
  });
}
