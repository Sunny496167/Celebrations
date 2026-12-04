import type { FastifyInstance } from 'fastify';
import { nanoid } from 'nanoid';
import { z } from 'zod';
import { store } from '../../plugins/store.js';

const contactSchema = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.string().trim().email().max(150),
  subject: z.string().trim().min(2).max(160),
  message: z.string().trim().min(10).max(3000),
});

export async function contactRoutes(app: FastifyInstance): Promise<void> {
  app.post('/api/v1/contact', async (request, reply) => {
    const parsed = contactSchema.safeParse(request.body);
    if (!parsed.success) {
      return reply.code(400).send({
        success: false,
        error: {
          code: 'VALIDATION_ERROR',
          message: 'Please provide a valid name, email, subject, and message (at least 10 characters).',
        },
      });
    }

    const record = {
      id: `msg-${nanoid(10)}`,
      ...parsed.data,
      createdAt: new Date().toISOString(),
    };

    if (!store.db.contacts) store.db.contacts = [];
    store.db.contacts.push(record);
    store.save();

    return reply.code(201).send({
      success: true,
      data: { id: record.id, createdAt: record.createdAt },
    });
  });
}
