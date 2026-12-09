import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { resolve } from 'node:path';

const require = createRequire(import.meta.url);
const crewAvatars = require('./crew-avatars.js');

const ROOT = resolve(import.meta.dirname, '../..');
const EXPECTED_IDS = ['vorei', 'jelly', 'go', 'kei', 'sususu', 'volcano', 'good-sun'];

test('crew-avatars exports all 7 member IDs with crisp 32x32 SVG markup', () => {
  assert.deepEqual(Object.keys(crewAvatars.CREW_AVATARS).sort(), [...EXPECTED_IDS].sort());

  for (const id of EXPECTED_IDS) {
    const spec = crewAvatars.getCrewAvatarSpec(id);
    assert.ok(spec && spec.id === id, `${id} spec should exist`);
    const svg = crewAvatars.renderCrewAvatarSvg(id, { size: 48 });
    assert.ok(svg.length > 200, `${id} should return rich pixel SVG`);
    assert.match(svg, /^<svg\b[^>]*xmlns="http:\/\/www\.w3\.org\/2000\/svg"/, `${id} must declare SVG xmlns`);
    assert.match(svg, /viewBox="0 0 32 32"/, `${id} must use 32x32 pixel grid`);
    assert.match(svg, /shape-rendering="crispEdges"/, `${id} must enforce crispEdges`);
    assert.match(svg, /width="48"/);
    assert.match(svg, /height="48"/);
  }
});

test('renderCrewAvatarSvg returns empty string for unknown or empty IDs', () => {
  assert.equal(crewAvatars.renderCrewAvatarSvg('unknown-member'), '');
  assert.equal(crewAvatars.renderCrewAvatarSvg(''), '');
  assert.equal(crewAvatars.renderCrewAvatarSvg(null), '');
  assert.equal(crewAvatars.getCrewAvatarSpec('unknown-member'), null);
});

test('index.html and members.html load crew-avatars.js and reference all 7 valid member IDs', () => {
  for (const page of ['index.html', 'members.html']) {
    const html = readFileSync(resolve(ROOT, page), 'utf8');
    assert.match(html, /src="\/assets\/js\/crew-avatars\.js"/, `${page} must load crew-avatars.js`);
    for (const id of EXPECTED_IDS) {
      assert.ok(
        html.includes(`data-crew-avatar="${id}"`),
        `${page} must mount crew avatar for ${id}`
      );
    }
  }
});
