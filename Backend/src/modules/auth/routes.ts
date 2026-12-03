import bcrypt from 'bcryptjs';
import type { FastifyInstance } from 'fastify';
import { nanoid } from 'nanoid';
import { z } from 'zod';
import { getAuthenticatedUser, requireAuth } from '../../middleware/auth.js';
import { store } from '../../plugins/store.js';

const registerSchema = z.object({
  name: z.string().trim().min(2).max(80),
  email: z.string().trim().email().toLowerCase(),
  password: z.string().min(6).max(100),
});

const loginSchema = z.object({
  email: z.string().trim().email().toLowerCase(),
  password: z.string().min(1),
});

const updateProfileSchema = z.object({
  name: z.string().trim().min(2).max(80).optional(),
  planId: z.enum(['free', 'single', 'creator']).optional(),
});

function sanitizeUser(user: (typeof store.db.users)[number]) {
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
    planId: user.planId,
    createdAt: user.createdAt,
  };
}

export async function authRoutes(app: FastifyInstance): Promise<void> {
  app.post('/api/v1/auth/register', async (request, reply) => {
    const parsed = registerSchema.safeParse(request.body);
    if (!parsed.success) {
      return reply.code(400).send({
        success: false,
        error: { code: 'VALIDATION_ERROR', message: 'Invalid registration details.', details: parsed.error.flatten() },
      });
    }

    const exists = store.db.users.some((u) => u.email === parsed.data.email);
    if (exists) {
      return reply.code(409).send({
        success: false,
        error: { code: 'EMAIL_EXISTS', message: 'An account with this email already exists.' },
      });
    }

    const now = new Date().toISOString();
    const user = {
      id: `user-${nanoid(10)}`,
      name: parsed.data.name,
      email: parsed.data.email,
      passwordHash: bcrypt.hashSync(parsed.data.password, 10),
      role: 'user' as const,
      planId: 'free' as const,
      createdAt: now,
      updatedAt: now,
    };

    store.db.users.push(user);
    store.save();

    const token = app.jwt.sign({ sub: user.id, role: user.role }, { expiresIn: '7d' });
    return reply.code(201).send({
      success: true,
      data: { token, user: sanitizeUser(user) },
    });
  });

  app.post('/api/v1/auth/login', async (request, reply) => {
    const parsed = loginSchema.safeParse(request.body);
    if (!parsed.success) {
      return reply.code(400).send({
        success: false,
        error: { code: 'VALIDATION_ERROR', message: 'Email and password are required.' },
      });
    }

    const user = store.db.users.find((u) => u.email === parsed.data.email);
    if (!user || !bcrypt.compareSync(parsed.data.password, user.passwordHash)) {
      return reply.code(401).send({
        success: false,
        error: { code: 'INVALID_CREDENTIALS', message: 'Invalid email or password.' },
      });
    }

    if (user.suspended) {
      return reply.code(403).send({
        success: false,
        error: { code: 'ACCOUNT_SUSPENDED', message: 'This account has been suspended.' },
      });
    }

    const token = app.jwt.sign({ sub: user.id, role: user.role }, { expiresIn: '7d' });
    return reply.send({
      success: true,
      data: { token, user: sanitizeUser(user) },
    });
  });

  app.get('/api/v1/users/me', { preHandler: [requireAuth] }, async (request, reply) => {
    const user = getAuthenticatedUser(request);
    if (!user) return reply.code(401).send({ success: false });
    return reply.send({ success: true, data: sanitizeUser(user) });
  });

  app.patch('/api/v1/users/me', { preHandler: [requireAuth] }, async (request, reply) => {
    const user = getAuthenticatedUser(request);
    if (!user) return reply.code(401).send({ success: false });

    const parsed = updateProfileSchema.safeParse(request.body);
    if (!parsed.success) {
      return reply.code(400).send({
        success: false,
        error: { code: 'VALIDATION_ERROR', message: 'Invalid profile update.' },
      });
    }

    if (parsed.data.name) user.name = parsed.data.name;
    if (parsed.data.planId) user.planId = parsed.data.planId;
    user.updatedAt = new Date().toISOString();
    store.save();

    return reply.send({ success: true, data: sanitizeUser(user) });
  });

  app.delete('/api/v1/users/me', { preHandler: [requireAuth] }, async (request, reply) => {
    const user = getAuthenticatedUser(request);
    if (!user) return reply.code(401).send({ success: false });

    store.db.celebrations = store.db.celebrations.filter((c) => c.userId !== user.id);
    store.db.users = store.db.users.filter((u) => u.id !== user.id);
    store.save();

    return reply.send({ success: true, data: { deleted: true } });
  });
}
