import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { resolve } from 'node:path';

const require = createRequire(import.meta.url);
const cartridges = require('./cartridge-art.js');

const ROOT = resolve(import.meta.dirname, '../..');

const EXPECTED_IDS = [
  'kanji-slicer',
  'lumen-mirror',
  'mikiri-issen',
  'girigiri-brake',
  'blackhole-sweeper',
  'sorting-factory',
  'stealth-slacker',
  'wall-jumper',
  'kage-mane-dojo',
];

test('CARTRIDGE_SPECS covers all 9 games with sequential ROM codes and diverse finishes', () => {
  assert.deepEqual(Object.keys(cartridges.CARTRIDGE_SPECS), EXPECTED_IDS);

  const finishes = new Set();
  EXPECTED_IDS.forEach((id, idx) => {
    const spec = cartridges.getCartridgeSpec(id);
    assert.ok(spec, `missing spec for ${id}`);
    assert.equal(spec.code, `CN-0${idx + 1}`);
    finishes.add(spec.finish);
  });

  assert.ok(finishes.has('translucent'), 'must include translucent skeleton cartridges');
  assert.ok(finishes.has('gold'), 'must include collector gold cartridges');
  assert.ok(finishes.has('gloss'), 'must include glossy arcade cartridges');
  assert.ok(finishes.size >= 4, `expected at least 4 distinct finishes, got ${finishes.size}`);
  assert.equal(cartridges.getCartridgeSpec('non-existent'), null);
});

test('buildCartridgeSvgMarkup renders 220x126 hardware details, PCB pins, official seal, sheen, and hover motion hooks', () => {
  const seenClipIds = new Set();

  for (const id of EXPECTED_IDS) {
    const svg = cartridges.buildCartridgeSvgMarkup(id, { suffix: 'test' });
    assert.match(svg, /xmlns="http:\/\/www\.w3\.org\/2000\/svg"/, `${id} must declare SVG XML namespace`);
    assert.match(svg, /viewBox="0 0 220 126"/, `${id} should use 220x126 viewBox`);
    assert.match(svg, /data-layer="pcb-pins"/, `${id} should include gold PCB connector pins`);
    assert.match(svg, /data-layer="official-seal"/, `${id} should include pixel official seal`);
    assert.match(svg, /class="cart-sheen-layer"/, `${id} should include holographic sheen layer`);
    assert.match(svg, /cart-anim-/, `${id} should include hover animation layer`);

    const clipMatch = svg.match(/id="(clip-label-[^"]+)"/);
    assert.ok(clipMatch, `${id} must define a unique clipPath id`);
    assert.ok(!seenClipIds.has(clipMatch[1]), `duplicate clipPath id: ${clipMatch[1]}`);
    seenClipIds.add(clipMatch[1]);

    const spec = cartridges.getCartridgeSpec(id);
    if (spec.finish === 'translucent') {
      assert.match(svg, /data-layer="pcb-internals"/, `translucent ${id} must render internal PCB board`);
    }
  }

  assert.equal(cartridges.buildCartridgeSvgMarkup('unknown-id'), '');
});

test('index.html and minigames.html load shared cartridge-art assets and match valid game IDs', () => {
  for (const page of ['index.html', 'minigames.html']) {
    const html = readFileSync(resolve(ROOT, page), 'utf8');
    assert.match(html, /href="\/assets\/css\/cartridge-art\.css"/, `${page} must load cartridge-art.css`);
    assert.match(html, /src="\/assets\/js\/cartridge-art\.js"/, `${page} must load cartridge-art.js`);

    const matches = [...html.matchAll(/class="cartridge-well"[^>]*data-game-id="([^"]+)"/g)];
    assert.ok(matches.length > 0, `${page} must contain cartridge wells`);
    for (const m of matches) {
      assert.ok(cartridges.getCartridgeSpec(m[1]), `${page} references unknown game id ${m[1]}`);
    }
  }
});
