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
    assert.match(html, /href="\/assets\/css\/site-shell-shared\.css"/, `${page} must load site-shell-shared.css`);
    assert.doesNotMatch(html, /assets\/images\/pic0[1-9]\.webp/, `${page} must not use stale template og:image`);
  }
});

test('resolveHeroCameraConfig returns expected presets and falls back safely', () => {
  assert.deepEqual(shell.resolveHeroCameraConfig('desk'), {
    mode: 'desk',
    fit: 'cover',
    objectPositionX: 0.05,
    objectPositionY: 0.5,
  });
  assert.deepEqual(shell.resolveHeroCameraConfig('skyline'), {
    mode: 'skyline',
    fit: 'cover',
    objectPositionX: 0.88,
    objectPositionY: 0.5,
  });
  assert.deepEqual(shell.resolveHeroCameraConfig('full'), {
    mode: 'full',
    fit: 'contain',
    objectPositionX: 0.5,
    objectPositionY: 0.5,
  });
  assert.equal(shell.resolveHeroCameraConfig('unknown').mode, 'desk');
});

test('mapCanvasPointer accurately maps cover (desk/skyline/center) and contain modes', () => {
  const mobileRect = { left: 10, top: 20, width: 342, height: 210 };

  // Desk mode (objectPositionX = 0.05): left edge reveals developer desk near x=17, right edge near x=310
  const deskLeft = shell.mapCanvasPointer({
    clientX: 10,
    clientY: 125,
    rect: mobileRect,
    fit: 'cover',
    objectPositionX: 0.05,
  });
  assert.ok(deskLeft.inBounds);
  assert.ok(deskLeft.x > 15 && deskLeft.x < 20, `expected deskLeft.x near 17.3, got ${deskLeft.x}`);
  assert.ok(Math.abs(deskLeft.y - 90) < 0.01);

  // Skyline mode (objectPositionX = 0.88): reveals cartridge rack & right-side rainy city
  const skylineLeft = shell.mapCanvasPointer({
    clientX: 10,
    clientY: 125,
    rect: mobileRect,
    fit: 'cover',
    objectPositionX: 0.88,
  });
  assert.ok(skylineLeft.inBounds);
  assert.ok(skylineLeft.x > 300 && skylineLeft.x < 312, `expected skylineLeft.x near 305.2, got ${skylineLeft.x}`);

  // Full contain mode: full 0..640 width maps linearly
  const fullRect = { left: 0, top: 0, width: 320, height: 90 };
  const fullMid = shell.mapCanvasPointer({
    clientX: 160,
    clientY: 45,
    rect: fullRect,
    fit: 'contain',
  });
  assert.ok(fullMid.inBounds);
  assert.ok(Math.abs(fullMid.x - 320) < 0.01);
  assert.ok(Math.abs(fullMid.y - 90) < 0.01);

  // Degenerate rect returns out of bounds safely
  const invalid = shell.mapCanvasPointer({ clientX: 0, clientY: 0, rect: { left: 0, top: 0, width: 0, height: 0 } });
  assert.equal(invalid.inBounds, false);
});

test('formatCrtActionText normalizes CLICK/TAP and Japanese equivalents for touch vs desktop', () => {
  assert.equal(shell.formatCrtActionText('CLICK TO ACCEL! 🏎️', true), 'TAP TO ACCEL! 🏎️');
  assert.equal(shell.formatCrtActionText('CLICK TO ACCEL! 🏎️', false), 'CLICK TO ACCEL! 🏎️');
  assert.equal(shell.formatCrtActionText('🛑 TAP TO BRAKE!! 🛑', false), '🛑 CLICK TO BRAKE!! 🛑');
  assert.equal(shell.formatCrtActionText('🛑 TAP TO BRAKE!! 🛑', true), '🛑 TAP TO BRAKE!! 🛑');
  assert.equal(shell.formatCrtActionText('合図「斬」で即クリック ⚡', true), '合図「斬」で即タップ ⚡');
  assert.equal(shell.formatCrtActionText('画面タップで再挑戦 🔄', false), '画面クリックで再挑戦 🔄');
  assert.equal(shell.formatCrtActionText(null, true), '');
});


