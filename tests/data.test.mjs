import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { STOPS, LETTER } from '../js/data.js';

test('has the 11 stops from the spec, finale last', () => {
  assert.equal(STOPS.length, 11);
  assert.equal(STOPS[0].dial, 'Nov 19');
  assert.equal(STOPS.at(-1).finale, true);
  assert.equal(STOPS.filter(s => s.finale).length, 1);
});

test('every photo exists on disk', () => {
  for (const s of STOPS) for (const p of s.photos)
    assert.ok(existsSync(new URL('../' + p, import.meta.url)), p);
});

test('letter is the approved text', () => {
  assert.ok(LETTER.startsWith('To my love,'));
  assert.ok(LETTER.includes('Happy 1st anniversary.'));
  assert.ok(LETTER.trim().endsWith('— Rea'));
});
