import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { createStaticServer, isBlockedPath } = require('./server.js');

async function withServer(fn) {
  const server = createStaticServer();
  await new Promise((resolve) => {
    server.listen(0, '127.0.0.1', resolve);
  });
  const address = server.address();
  const baseUrl = `http://127.0.0.1:${address.port}`;
  try {
    await fn(baseUrl);
  } finally {
    await new Promise((resolve, reject) => {
      server.close((err) => (err ? reject(err) : resolve()));
      if (typeof server.closeAllConnections === 'function') {
        server.closeAllConnections();
      }
    });
  }
}

test('isBlockedPath blocks sensitive repo files and allows public routes', () => {
  assert.equal(isBlockedPath('/package.json'), true);
  assert.equal(isBlockedPath('/metadata.json'), true);
  assert.equal(isBlockedPath('/server.js'), true);
  assert.equal(isBlockedPath('/bun.lock'), true);
  assert.equal(isBlockedPath('/assets/js/site-shell.test.mjs'), true);
  assert.equal(isBlockedPath('/scripts/run-minigame-tests.mjs'), true);
  assert.equal(isBlockedPath('/.github/workflows/deploy.yml'), true);
  assert.equal(isBlockedPath('/.htaccess'), true);
  assert.equal(isBlockedPath('/README.md'), true);
  assert.equal(isBlockedPath('/convert.py'), true);

  assert.equal(isBlockedPath('/'), false);
  assert.equal(isBlockedPath('/index.html'), false);
  assert.equal(isBlockedPath('/minigames.html'), false);
  assert.equal(isBlockedPath('/wall-jumper/'), false);
  assert.equal(isBlockedPath('/manifest.webmanifest'), false);
});

test('server serves homepage, HEAD checks, minigame routes, directory redirect, webmanifest, redirects, and 404', async () => {
  await withServer(async (baseUrl) => {
    const headRes = await fetch(`${baseUrl}/`, { method: 'HEAD' });
    assert.equal(headRes.status, 200);

    const homeRes = await fetch(`${baseUrl}/`);
    assert.equal(homeRes.status, 200);
    assert.equal(homeRes.headers.get('x-content-type-options'), 'nosniff');
    assert.equal(homeRes.headers.get('referrer-policy'), 'strict-origin-when-cross-origin');
    const homeHtml = await homeRes.text();
    assert.match(homeHtml, /Corner Neighbor/);

    const dirRedirectRes = await fetch(`${baseUrl}/wall-jumper`, { redirect: 'manual' });
    assert.equal(dirRedirectRes.status, 301);
    assert.equal(dirRedirectRes.headers.get('location'), '/wall-jumper/');

    const gameRes = await fetch(`${baseUrl}/wall-jumper/`);
    assert.equal(gameRes.status, 200);
    const gameHtml = await gameRes.text();
    assert.match(gameHtml, /WALL JUMPER/);

    const manifestRes = await fetch(`${baseUrl}/manifest.webmanifest`);
    assert.equal(manifestRes.status, 200);
    assert.match(manifestRes.headers.get('content-type') || '', /application\/manifest\+json/);

    const redirectRes = await fetch(`${baseUrl}/contact.php`, { redirect: 'manual' });
    assert.equal(redirectRes.status, 303);
    assert.equal(redirectRes.headers.get('location'), '/#dispatch');

    const blockedRes = await fetch(`${baseUrl}/package.json`);
    assert.equal(blockedRes.status, 404);

    const notFoundRes = await fetch(`${baseUrl}/definitely-does-not-exist`);
    assert.equal(notFoundRes.status, 404);
    const notFoundHtml = await notFoundRes.text();
    assert.match(notFoundHtml, /404 NOT FOUND/);
  });
});
