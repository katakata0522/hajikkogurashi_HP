import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { resolve } from 'node:path';

const require = createRequire(import.meta.url);
const shell = require('./site-shell.js');

const ROOT = resolve(import.meta.dirname, '../..');

test('resolveReadabilityState handles valid, invalid, and fallback values', () => {
  assert.deepEqual(shell.resolveReadabilityState('standard', 'md'), { mode: 'standard', size: 'md' });
  assert.deepEqual(shell.resolveReadabilityState('pixel', 'lg'), { mode: 'pixel', size: 'lg' });
  assert.deepEqual(shell.resolveReadabilityState(null, null), { mode: 'pixel', size: 'lg' });
  assert.deepEqual(shell.resolveReadabilityState('bogus', 'xl', 'pixel', 'lg'), { mode: 'pixel', size: 'lg' });
});

test('toggleFontMode and toggleFontSize flip states deterministically', () => {
  assert.equal(shell.toggleFontMode('pixel'), 'standard');
  assert.equal(shell.toggleFontMode('standard'), 'pixel');
  assert.equal(shell.toggleFontSize('lg'), 'md');
  assert.equal(shell.toggleFontSize('md'), 'lg');
});

test('isSafeNavigationUrl accepts relative paths and http(s), rejects unsafe schemes', () => {
  assert.equal(shell.isSafeNavigationUrl('/girigiri-brake/'), true);
  assert.equal(shell.isSafeNavigationUrl('https://note.com/hajikkogurashi01'), true);
  assert.equal(shell.isSafeNavigationUrl('//evil.example/path'), false);
  assert.equal(shell.isSafeNavigationUrl('javascript:alert(1)'), false);
  assert.equal(shell.isSafeNavigationUrl('data:text/html,<script>'), false);
  assert.equal(shell.isSafeNavigationUrl(''), false);
});

test('refactored pages load shared assets without blocking confirm/prompt or inline onclick', () => {
  const indexHtml = readFileSync(resolve(ROOT, 'index.html'), 'utf8');
  assert.match(indexHtml, /href="\/assets\/css\/home-atelier\.css"/);
  assert.match(indexHtml, /src="\/assets\/js\/site-shell\.js"/);
  assert.match(indexHtml, /src="\/assets\/js\/home-atelier\.js"/);
  assert.doesNotMatch(indexHtml, /href="https:\/\/hajikkoroom\.xsrv\.jp\/girigiri-brake\/"/);

  const homeJs = readFileSync(resolve(ROOT, 'assets/js/home-atelier.js'), 'utf8');
  assert.doesNotMatch(homeJs, /\bconfirm\(/);
  assert.doesNotMatch(homeJs, /\bprompt\(/);
  assert.doesNotMatch(homeJs, /onclick=/);
  assert.match(homeJs, /visibilitychange/);

  for (const page of [
    'minigames.html',
    'portfolio.html',
    'members.html',
    'aboutus.html',
    'coming-soon.html',
    'news.html',
    '404.html',
  ]) {
    const html = readFileSync(resolve(ROOT, page), 'utf8');
    assert.match(html, /src="\/assets\/js\/site-shell\.js"/, `${page} must load site-shell.js`);
    assert.doesNotMatch(html, /assets\/images\/pic0[1-9]\.webp/, `${page} must not use stale template og:image`);
  }
});
