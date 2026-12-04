import cors from '@fastify/cors';
import jwt from '@fastify/jwt';
import multipart from '@fastify/multipart';
import rateLimit from '@fastify/rate-limit';
import fastifyStatic from '@fastify/static';
import Fastify from 'fastify';
import { env } from './config/env.js';
import { UPLOADS_DIR } from './plugins/store.js';
import { adminRoutes } from './modules/admin/routes.js';
import { aiRoutes } from './modules/ai/routes.js';
import { analyticsRoutes } from './modules/analytics/routes.js';
import { authRoutes } from './modules/auth/routes.js';
import { catalogRoutes } from './modules/catalog/routes.js';
import { celebrationRoutes } from './modules/celebrations/routes.js';
import { contactRoutes } from './modules/contact/routes.js';
import { mediaRoutes } from './modules/media/routes.js';

export function buildApp() {
  const app = Fastify({
    logger: env.nodeEnv !== 'test',
  });

  app.register(cors, {
    origin: true,
    credentials: true,
  });

  app.register(jwt, {
    secret: env.jwtSecret,
  });

  app.register(multipart, {
    limits: {
      fileSize: 10 * 1024 * 1024,
      files: 1,
    },
  });

  app.register(rateLimit, {
    max: 200,
    timeWindow: '1 minute',
  });

  app.register(fastifyStatic, {
    root: UPLOADS_DIR,
    prefix: '/uploads/',
    decorateReply: false,
  });

  app.get('/api/v1/health', async () => ({
    success: true,
    data: { status: 'ok', timestamp: new Date().toISOString() },
  }));

  app.register(authRoutes);
  app.register(catalogRoutes);
  app.register(celebrationRoutes);
  app.register(mediaRoutes);
  app.register(aiRoutes);
  app.register(analyticsRoutes);
  app.register(contactRoutes);
  app.register(adminRoutes);

  return app;
}
