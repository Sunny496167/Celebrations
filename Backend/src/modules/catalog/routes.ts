import type { FastifyInstance } from 'fastify';
import { store } from '../../plugins/store.js';
import { PLANS } from '../../schemas/celebration.js';

export async function catalogRoutes(app: FastifyInstance): Promise<void> {
  app.get('/api/v1/templates', async (request, reply) => {
    const query = request.query as { category?: string };
    let templates = store.db.templates.filter((t) => t.status === 'published');
    if (query.category) {
      templates = templates.filter((t) => t.category === query.category);
    }
    return reply.send({ success: true, data: templates });
  });

  app.get('/api/v1/templates/:id', async (request, reply) => {
    const { id } = request.params as { id: string };
    const template = store.db.templates.find((t) => t.id === id);
    if (!template) {
      return reply.code(404).send({
        success: false,
        error: { code: 'NOT_FOUND', message: 'Template not found.' },
      });
    }
    return reply.send({ success: true, data: template });
  });

  app.get('/api/v1/music', async (request, reply) => {
    const query = request.query as { category?: string };
    let tracks = store.db.music;
    if (query.category && query.category !== 'All') {
      tracks = tracks.filter((m) => m.category.toLowerCase() === query.category?.toLowerCase());
    }
    return reply.send({ success: true, data: tracks });
  });

  app.get('/api/v1/music/:id', async (request, reply) => {
    const { id } = request.params as { id: string };
    const track = store.db.music.find((m) => m.id === id);
    if (!track) {
      return reply.code(404).send({
        success: false,
        error: { code: 'NOT_FOUND', message: 'Music track not found.' },
      });
    }
    return reply.send({ success: true, data: track });
  });

  app.get('/api/v1/plans', async (_request, reply) => {
    return reply.send({ success: true, data: Object.values(PLANS) });
  });
}
