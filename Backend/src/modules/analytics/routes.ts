import type { FastifyInstance } from 'fastify';
import { nanoid } from 'nanoid';
import { z } from 'zod';
import { getAuthenticatedUser, requireAuth } from '../../middleware/auth.js';
import { store } from '../../plugins/store.js';

const eventSchema = z.object({
  celebrationId: z.string().min(1),
  eventType: z.enum(['page_view', 'audio_start', 'carousel_interact', 'surprise_open', 'reaction']),
  deviceCategory: z.enum(['mobile', 'tablet', 'desktop']).default('desktop'),
  durationSec: z.number().min(0).max(7200).optional(),
});

export async function analyticsRoutes(app: FastifyInstance): Promise<void> {
  app.post('/api/v1/analytics/events', async (request, reply) => {
    const parsed = eventSchema.safeParse(request.body);
    if (!parsed.success) {
      return reply.code(400).send({ success: false, error: { code: 'VALIDATION_ERROR', message: 'Invalid event.' } });
    }

    const cel = store.db.celebrations.find((c) => c.id === parsed.data.celebrationId && c.status === 'published');
    if (!cel) {
      return reply.code(404).send({ success: false, error: { code: 'NOT_FOUND', message: 'Celebration not found.' } });
    }

    const visitorHash = Buffer.from(`${request.ip}:${request.headers['user-agent'] ?? ''}`)
      .toString('base64')
      .slice(0, 16);

    store.db.analytics.push({
      id: `evt-${nanoid(8)}`,
      celebrationId: cel.id,
      eventType: parsed.data.eventType,
      deviceCategory: parsed.data.deviceCategory,
      visitorHash,
      durationSec: parsed.data.durationSec,
      createdAt: new Date().toISOString(),
    });
    if (store.db.analytics.length > 5000) {
      store.db.analytics = store.db.analytics.slice(-4000);
    }
    store.save();

    return reply.code(201).send({ success: true, data: { recorded: true } });
  });

  app.get('/api/v1/celebrations/:id/analytics', { preHandler: [requireAuth] }, async (request, reply) => {
    const user = getAuthenticatedUser(request)!;
    const { id } = request.params as { id: string };
    const cel = store.db.celebrations.find((c) => c.id === id);

    if (!cel) return reply.code(404).send({ success: false, error: { code: 'NOT_FOUND', message: 'Not found.' } });
    if (cel.userId !== user.id && user.role !== 'admin') {
      return reply.code(403).send({ success: false, error: { code: 'FORBIDDEN', message: 'Access denied.' } });
    }

    const events = store.db.analytics.filter((e) => e.celebrationId === cel.id);
    const uniqueVisitors = new Set(events.map((e) => e.visitorHash)).size;
    const audioStarts = events.filter((e) => e.eventType === 'audio_start').length;
    const carouselInteractions = events.filter((e) => e.eventType === 'carousel_interact').length;
    const surpriseOpens = events.filter((e) => e.eventType === 'surprise_open').length;

    const deviceBreakdown = {
      mobile: events.filter((e) => e.deviceCategory === 'mobile').length,
      tablet: events.filter((e) => e.deviceCategory === 'tablet').length,
      desktop: events.filter((e) => e.deviceCategory === 'desktop').length,
    };

    return reply.send({
      success: true,
      data: {
        totalViews: cel.viewCount,
        uniqueVisitors: Math.max(uniqueVisitors, cel.viewCount > 0 ? 1 : 0),
        audioStarts,
        carouselInteractions,
        surpriseOpens,
        deviceBreakdown,
        wishesCount: cel.visitorWishes.length,
        reactions: cel.reactions,
        lastUpdated: cel.updatedAt,
      },
    });
  });
}
