import fs from 'node:fs';
import path from 'node:path';
import type { FastifyInstance } from 'fastify';
import { nanoid } from 'nanoid';
import { getAuthenticatedUser, requireAuth } from '../../middleware/auth.js';
import { store, UPLOADS_DIR } from '../../plugins/store.js';
import { PLANS } from '../../schemas/celebration.js';

function detectImageType(buffer: Buffer): 'jpeg' | 'png' | 'webp' | null {
  if (buffer.length < 12) return null;
  // JPEG: FF D8 FF
  if (buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff) return 'jpeg';
  // PNG: 89 50 4E 47
  if (buffer[0] === 0x89 && buffer[1] === 0x50 && buffer[2] === 0x4e && buffer[3] === 0x47) return 'png';
  // WebP: RIFF....WEBP
  if (
    buffer.subarray(0, 4).toString('ascii') === 'RIFF' &&
    buffer.subarray(8, 12).toString('ascii') === 'WEBP'
  ) {
    return 'webp';
  }
  return null;
}

export async function mediaRoutes(app: FastifyInstance): Promise<void> {
  app.post('/api/v1/media/upload/:celebrationId', { preHandler: [requireAuth] }, async (request, reply) => {
    const user = getAuthenticatedUser(request)!;
    const plan = PLANS[user.planId];
    const { celebrationId } = request.params as { celebrationId: string };

    const cel = store.db.celebrations.find((c) => c.id === celebrationId);
    if (!cel) {
      return reply.code(404).send({ success: false, error: { code: 'NOT_FOUND', message: 'Celebration not found.' } });
    }
    if (cel.userId !== user.id && user.role !== 'admin') {
      return reply.code(403).send({ success: false, error: { code: 'FORBIDDEN', message: 'Access denied.' } });
    }

    const maxAllowed = Math.min(cel.settings.imageLimit || 5, plan.maxImagesPerCelebration);
    if (cel.media.length >= maxAllowed) {
      return reply.code(403).send({
        success: false,
        error: {
          code: 'IMAGE_LIMIT_REACHED',
          message: `Maximum of ${maxAllowed} images reached for this celebration.`,
        },
      });
    }

    const file = await request.file();
    if (!file) {
      return reply.code(400).send({
        success: false,
        error: { code: 'NO_FILE', message: 'No image file provided.' },
      });
    }

    const buffer = await file.toBuffer();
    if (buffer.length > 10 * 1024 * 1024) {
      return reply.code(413).send({
        success: false,
        error: { code: 'FILE_TOO_LARGE', message: 'Image must be 10 MB or smaller.' },
      });
    }

    const detected = detectImageType(buffer);
    if (!detected) {
      return reply.code(400).send({
        success: false,
        error: { code: 'UNSUPPORTED_FORMAT', message: 'Only valid JPEG, PNG, and WebP images are allowed.' },
      });
    }

    const ext = detected === 'jpeg' ? 'jpg' : detected;
    const mediaId = `med-${nanoid(10)}`;
    const filename = `${mediaId}.${ext}`;
    fs.writeFileSync(path.join(UPLOADS_DIR, filename), buffer);

    const item = {
      id: mediaId,
      url: `/uploads/${filename}`,
      caption: '',
      altText: file.filename.replace(/\.[^.]+$/, '') || 'Celebration memory',
      order: cel.media.length,
      sizeBytes: buffer.length,
      animation: {
        entrance: 'zoom-in' as const,
        transition: 'fade' as const,
        durationMs: 800,
        delayMs: 100,
      },
    };

    cel.media.push(item);
    cel.updatedAt = new Date().toISOString();
    store.save();
    store.invalidateCache(`public:${cel.slug}`);

    return reply.code(201).send({ success: true, data: item });
  });

  app.delete('/api/v1/media/:celebrationId/:mediaId', { preHandler: [requireAuth] }, async (request, reply) => {
    const user = getAuthenticatedUser(request)!;
    const { celebrationId, mediaId } = request.params as { celebrationId: string; mediaId: string };

    const cel = store.db.celebrations.find((c) => c.id === celebrationId);
    if (!cel) return reply.code(404).send({ success: false, error: { code: 'NOT_FOUND', message: 'Not found.' } });
    if (cel.userId !== user.id && user.role !== 'admin') {
      return reply.code(403).send({ success: false, error: { code: 'FORBIDDEN', message: 'Access denied.' } });
    }

    const item = cel.media.find((m) => m.id === mediaId);
    if (item && item.url.startsWith('/uploads/')) {
      const filePath = path.join(UPLOADS_DIR, path.basename(item.url));
      if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
    }

    cel.media = cel.media
      .filter((m) => m.id !== mediaId)
      .map((m, idx) => ({ ...m, order: idx }));
    cel.updatedAt = new Date().toISOString();
    store.save();
    store.invalidateCache(`public:${cel.slug}`);

    return reply.send({ success: true, data: { deleted: true } });
  });
}
