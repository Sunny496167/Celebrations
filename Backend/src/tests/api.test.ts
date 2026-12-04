import assert from 'node:assert/strict';
import test from 'node:test';
import { buildApp } from '../app.js';
import { normalizeSlug } from '../schemas/celebration.js';

test('normalizeSlug sanitizes unsafe characters and spaces', () => {
  assert.equal(normalizeSlug('  Rahul Birthday 2026!! '), 'rahul-birthday-2026');
  assert.equal(normalizeSlug('Hello---World'), 'hello-world');
});

test('full celebration API lifecycle: login, create, update, publish, public fetch, unpublish', async () => {
  const app = buildApp();

  const health = await app.inject({ method: 'GET', url: '/api/v1/health' });
  assert.equal(health.statusCode, 200);

  const login = await app.inject({
    method: 'POST',
    url: '/api/v1/auth/login',
    payload: { email: 'demo@celebrations.app', password: 'demo1234' },
  });
  assert.equal(login.statusCode, 200);
  const { token } = login.json().data;
  assert.ok(token);

  const created = await app.inject({
    method: 'POST',
    url: '/api/v1/celebrations',
    headers: { authorization: `Bearer ${token}` },
    payload: { category: 'birthday', templateId: 'birthday-dreamy', recipientName: 'TestUser' },
  });
  assert.equal(created.statusCode, 201);
  const cel = created.json().data;

  // Reserved slug should fail
  const badSlug = await app.inject({
    method: 'PATCH',
    url: `/api/v1/celebrations/${cel.id}`,
    headers: { authorization: `Bearer ${token}` },
    payload: { slug: 'admin' },
  });
  assert.equal(badSlug.statusCode, 400);

  // Draft should not be publicly accessible
  const draftPublic = await app.inject({ method: 'GET', url: `/api/v1/public/celebrations/${cel.slug}` });
  assert.equal(draftPublic.statusCode, 404);

  // Publish
  const pub = await app.inject({
    method: 'POST',
    url: `/api/v1/celebrations/${cel.id}/publish`,
    headers: { authorization: `Bearer ${token}` },
  });
  assert.equal(pub.statusCode, 200);

  // Public fetch succeeds without auth
  const livePublic = await app.inject({ method: 'GET', url: `/api/v1/public/celebrations/${cel.slug}` });
  assert.equal(livePublic.statusCode, 200);
  assert.equal(livePublic.json().data.recipient.name, 'TestUser');

  // Unpublish & verify denied
  const unpub = await app.inject({
    method: 'POST',
    url: `/api/v1/celebrations/${cel.id}/unpublish`,
    headers: { authorization: `Bearer ${token}` },
  });
  assert.equal(unpub.statusCode, 200);

  const afterUnpub = await app.inject({ method: 'GET', url: `/api/v1/public/celebrations/${cel.slug}` });
  assert.equal(afterUnpub.statusCode, 404);

  // Clean up test celebration
  const del = await app.inject({
    method: 'DELETE',
    url: `/api/v1/celebrations/${cel.id}`,
    headers: { authorization: `Bearer ${token}` },
  });
  assert.equal(del.statusCode, 200);

  await app.close();
});

test('marketplace tiers (free, semi, paid) and contact submission', async () => {
  const app = buildApp();

  const tplRes = await app.inject({ method: 'GET', url: '/api/v1/templates' });
  assert.equal(tplRes.statusCode, 200);
  const templates = tplRes.json().data as Array<{ id: string; pricingTier: string }>;
  assert.ok(templates.some((t) => t.id === 'wedding-royal-vivah' && t.pricingTier === 'paid'));
  assert.ok(templates.some((t) => t.id === 'wedding-floral-garden' && t.pricingTier === 'semi'));
  assert.ok(templates.some((t) => t.id === 'birthday-confetti-bash' && t.pricingTier === 'free'));

  // Register a free-plan user
  const uniqueEmail = `freetier-${Date.now()}@example.com`;
  const reg = await app.inject({
    method: 'POST',
    url: '/api/v1/auth/register',
    payload: { name: 'Free User', email: uniqueEmail, password: 'password123' },
  });
  assert.equal(reg.statusCode, 201);
  const { token } = reg.json().data;

  // Paid template should be blocked on free plan
  const paidAttempt = await app.inject({
    method: 'POST',
    url: '/api/v1/celebrations',
    headers: { authorization: `Bearer ${token}` },
    payload: { category: 'wedding', templateId: 'wedding-royal-vivah' },
  });
  assert.equal(paidAttempt.statusCode, 403);

  // Semi template should succeed on free plan
  const semiAttempt = await app.inject({
    method: 'POST',
    url: '/api/v1/celebrations',
    headers: { authorization: `Bearer ${token}` },
    payload: { category: 'wedding', templateId: 'wedding-floral-garden', recipientName: 'Aarav & Ananya' },
  });
  assert.equal(semiAttempt.statusCode, 201);
  const semiCel = semiAttempt.json().data;

  // AI generation on semi template should be blocked on free plan
  const semiAiAttempt = await app.inject({
    method: 'POST',
    url: '/api/v1/ai/generate-message',
    headers: { authorization: `Bearer ${token}` },
    payload: {
      category: 'wedding',
      recipientName: 'Aarav & Ananya',
      templateId: 'wedding-floral-garden',
    },
  });
  assert.equal(semiAiAttempt.statusCode, 403);
  assert.equal(semiAiAttempt.json().error.code, 'SEMI_AI_LOCKED');

  // Changing carousel mode on semi template should be blocked on free plan
  const semiCarouselAttempt = await app.inject({
    method: 'PATCH',
    url: `/api/v1/celebrations/${semiCel.id}`,
    headers: { authorization: `Bearer ${token}` },
    payload: { layout: { carouselMode: '3d-carousel', autoplay: true } },
  });
  assert.equal(semiCarouselAttempt.statusCode, 403);
  assert.equal(semiCarouselAttempt.json().error.code, 'SEMI_CAROUSEL_LOCKED');

  // Contact submission
  const contactRes = await app.inject({
    method: 'POST',
    url: '/api/v1/contact',
    payload: {
      name: 'Test Sender',
      email: 'sender@example.com',
      subject: 'Custom Wedding Invite',
      message: 'We would love a custom royal wedding invitation template.',
    },
  });
  assert.equal(contactRes.statusCode, 201);

  await app.close();
});
