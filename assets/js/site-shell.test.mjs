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

test('resolveHeroSceneLayout provides valid wide (640x180) and compact mobile (360x180) geometry', () => {
  const wide = shell.resolveHeroSceneLayout(false);
  assert.equal(wide.mode, 'wide');
  assert.equal(wide.width, 640);
  assert.equal(wide.height, 180);
  assert.equal(wide.windowX, 268);

  const compact = shell.resolveHeroSceneLayout(true);
  assert.equal(compact.mode, 'compact');
  assert.equal(compact.width, 360);
  assert.equal(compact.height, 180);
  assert.equal(compact.windowX, 230);

  // Every interactive hit box must remain strictly inside the canvas bounds on both modes
  for (const layout of [wide, compact]) {
    for (const [name, box] of Object.entries(layout.hitBoxes)) {
      assert.ok(box.x1 >= 0 && box.x2 <= layout.width, `${layout.mode}.${name} X out of bounds`);
      assert.ok(box.y1 >= 0 && box.y2 <= layout.height, `${layout.mode}.${name} Y out of bounds`);
      assert.ok(box.x2 > box.x1 && box.y2 > box.y1, `${layout.mode}.${name} degenerate box`);
    }
  }
});

test('detectHeroHitTarget resolves all 7 interactive objects accurately on compact mobile and desktop layouts', () => {
  const compact = shell.resolveHeroSceneLayout(true);
  assert.equal(shell.detectHeroHitTarget(140, 18, compact), 'fan');
  assert.equal(shell.detectHeroHitTarget(70, 90, compact), 'lamp');
  assert.equal(shell.detectHeroHitTarget(118, 100, compact), 'coffee');
  assert.equal(shell.detectHeroHitTarget(95, 80, compact), 'monitor');
  assert.equal(shell.detectHeroHitTarget(305, 112, compact), 'rack');
  assert.equal(shell.detectHeroHitTarget(205, 142, compact), 'cat');
  assert.equal(shell.detectHeroHitTarget(270, 50, compact), 'window');
  assert.equal(shell.detectHeroHitTarget(15, 15, compact), 'room');

  const wide = shell.resolveHeroSceneLayout(false);
  assert.equal(shell.detectHeroHitTarget(150, 18, wide), 'fan');
  assert.equal(shell.detectHeroHitTarget(335, 112, wide), 'rack');
  assert.equal(shell.detectHeroHitTarget(215, 142, wide), 'cat');
  assert.equal(shell.detectHeroHitTarget(485, 30, wide), 'window');
});

test('index.html omits mobile camera switcher buttons in favor of unified responsive hero canvas', () => {
  const indexHtml = readFileSync(resolve(ROOT, 'index.html'), 'utf8');
  assert.doesNotMatch(indexHtml, /hero-mobile-camera-bar/);
  assert.doesNotMatch(indexHtml, /data-hero-cam=/);
});

test('legal pages use serious dark sans-serif layout with unified navigation and zero pixel fonts or legacy template CSS', () => {
  for (const page of ['terms-of-service.html', 'privacy-policy.html']) {
    const html = readFileSync(resolve(ROOT, page), 'utf8');
    assert.match(html, /<body class="legal-page">/, `${page} must use legal-page body class`);
    assert.match(html, /href="\/assets\/css\/site-shell-shared\.css"/, `${page} must load site-shell-shared.css`);
    assert.match(html, /src="\/assets\/js\/site-shell\.js"/, `${page} must load site-shell.js`);
    assert.match(html, /Noto\+Sans\+JP/, `${page} must load Noto Sans JP`);
    assert.doesNotMatch(html, /DotGothic16|Silkscreen|Share\+Tech\+Mono|Press\+Start\+2P/, `${page} must not load pixel or playful fonts`);
    assert.doesNotMatch(html, /assets\/css\/main\.css|HTML5 UP/, `${page} must not load legacy HTML5 UP stylesheet`);
    assert.doesNotMatch(html, /js-font-mode-toggle/, `${page} must not expose pixel-font toggle`);
  }
});

test('all 8 subpages use unified .cn-breadcrumb-bar starting from ホーム', () => {
  const subpages = [
    'minigames.html',
    'coming-soon.html',
    'portfolio.html',
    'members.html',
    'aboutus.html',
    'news.html',
    'terms-of-service.html',
    'privacy-policy.html',
  ];
  for (const page of subpages) {
    const html = readFileSync(resolve(ROOT, page), 'utf8');
    assert.match(html, /class="cn-breadcrumb-bar"/, `${page} must use unified .cn-breadcrumb-bar`);
    assert.match(html, /<a href="\/">ホーム<\/a>/, `${page} breadcrumb must link root as ホーム`);
    assert.doesNotMatch(html, /Press\+Start\+2P/, `${page} must not load unused Press Start 2P font`);
  }
});

test('minigames.html does not preload hidden 1x1 opacity:0 PNG thumbnails', () => {
  const html = readFileSync(resolve(ROOT, 'minigames.html'), 'utf8');
  assert.doesNotMatch(html, /opacity:\s*0[^>]*_thumbnail_/, 'minigames.html must not contain hidden thumbnail img tags');
  assert.doesNotMatch(html, /_thumbnail_[\w-]+\.png/, 'minigames.html must not download unused PNG thumbnails');
});

test('shouldHandleCrtShortcut gates global shortcuts to visible/focused CRT without blocking forms or modals', () => {
  assert.equal(shell.shouldHandleCrtShortcut({ isCrtVisible: false, isFocusInsideCrt: false }), false);
  assert.equal(shell.shouldHandleCrtShortcut({ isCrtVisible: true, isFocusInsideCrt: false }), true);
  assert.equal(shell.shouldHandleCrtShortcut({ isCrtVisible: false, isFocusInsideCrt: true }), true);
  assert.equal(shell.shouldHandleCrtShortcut({ isCrtVisible: true, isModalOpen: true }), false);
  assert.equal(shell.shouldHandleCrtShortcut({ isCrtVisible: true, hasModifier: true }), false);
  assert.equal(shell.shouldHandleCrtShortcut({ isCrtVisible: true, targetTag: 'INPUT' }), false);
  assert.equal(shell.shouldHandleCrtShortcut({ isCrtVisible: true, targetTag: 'textarea' }), false);
  assert.equal(shell.shouldHandleCrtShortcut({ isCrtVisible: true, targetTag: 'SELECT' }), false);
  assert.equal(shell.shouldHandleCrtShortcut({ isCrtVisible: true, isContentEditable: true }), false);
  assert.equal(shell.shouldHandleCrtShortcut(null), false);
});

test('isMidnightAtelierHour matches integer hours 0..4 only', () => {
  for (const h of [0, 1, 2, 3, 4]) {
    assert.equal(shell.isMidnightAtelierHour(h), true, `hour ${h} should be midnight atelier`);
  }
  for (const h of [5, 12, 23, -1, 24, 2.5, Number.NaN]) {
    assert.equal(shell.isMidnightAtelierHour(h), false, `hour ${h} should not be midnight atelier`);
  }
});

test('site assets contain zero window.open calls, legacy 194x104 cartridge SVGs, or transition: all', () => {
  const homeJs = readFileSync(resolve(ROOT, 'assets/js/home-atelier.js'), 'utf8');
  assert.doesNotMatch(homeJs, /\bwindow\.open\(/);

  for (const page of ['index.html', 'minigames.html']) {
    const html = readFileSync(resolve(ROOT, page), 'utf8');
    assert.doesNotMatch(html, /viewBox="0 0 194 104"/, `${page} must not retain legacy 194x104 cartridge SVG markup`);
  }

  const checkedFiles = [
    'index.html',
    'minigames.html',
    'portfolio.html',
    'coming-soon.html',
    'members.html',
    'aboutus.html',
    'news.html',
    '404.html',
    'secret.html',
    'terms-of-service.html',
    'privacy-policy.html',
    'assets/css/site-shell-shared.css',
    'assets/css/home-atelier.css',
  ];
  for (const rel of checkedFiles) {
    const content = readFileSync(resolve(ROOT, rel), 'utf8');
    assert.doesNotMatch(content, /transition:\s*all\b/i, `${rel} must not use transition: all`);
  }
});
