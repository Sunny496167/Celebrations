import type { FastifyReply, FastifyRequest } from 'fastify';
import { store } from '../plugins/store.js';
import type { UserRecord } from '../types/models.js';

export interface AuthJwtPayload {
  sub: string;
  role: 'user' | 'admin';
}

declare module '@fastify/jwt' {
  interface FastifyJWT {
    payload: AuthJwtPayload;
    user: AuthJwtPayload;
  }
}

export function getAuthenticatedUser(request: FastifyRequest): UserRecord | null {
  const userId = request.user?.sub;
  if (!userId) return null;
  const user = store.db.users.find((u) => u.id === userId && !u.suspended);
  return user ?? null;
}

export async function requireAuth(request: FastifyRequest, reply: FastifyReply): Promise<void> {
  try {
    await request.jwtVerify();
    const user = getAuthenticatedUser(request);
    if (!user) {
      reply.code(401).send({
        success: false,
        error: { code: 'UNAUTHORIZED', message: 'Invalid or suspended user session.' },
      });
      return;
    }
  } catch {
    reply.code(401).send({
      success: false,
      error: { code: 'UNAUTHORIZED', message: 'Authentication required.' },
    });
  }
}

export async function requireAdmin(request: FastifyRequest, reply: FastifyReply): Promise<void> {
  await requireAuth(request, reply);
  if (reply.sent) return;
  const user = getAuthenticatedUser(request);
  if (!user || user.role !== 'admin') {
    reply.code(403).send({
      success: false,
      error: { code: 'FORBIDDEN', message: 'Administrator access required.' },
    });
  }
}
