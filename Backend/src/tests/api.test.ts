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
