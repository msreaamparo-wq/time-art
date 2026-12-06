import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { STOPS, LETTER, getStop } from '../src/data.js';

test('11 stops, anniversary last with the letter', () => {
  assert.equal(STOPS.length, 11);
  assert.equal(STOPS.at(-1).id, 'anniversary');
  assert.ok(STOPS.at(-1).photos.includes('letter'));
  assert.equal(getStop('Today'), undefined);
});

test('every photo exists in public/', () => {
  for (const s of STOPS) for (const p of s.photos) {
    if (p === 'letter' || p === 'question') continue;
    assert.ok(existsSync(new URL('../public' + p, import.meta.url)), p);
  }
});

test('stop ids are unique', () => {
  assert.equal(new Set(STOPS.map(s => s.id)).size, STOPS.length);
});

test('letter is the approved text', () => {
  assert.ok(LETTER.startsWith('To my love,'));
  assert.ok(LETTER.trim().endsWith('— Rea'));
});

test('together counter counts from Dec 19, 2025 in the Philippines', async () => {
  const { TOGETHER_SINCE, HEART_ROOMS } = await import('../src/data.js');
  assert.equal(new Date(TOGETHER_SINCE).toISOString(), '2025-12-18T16:00:00.000Z');
  assert.equal(HEART_ROOMS.length, 10);
});

test('future wing sits past Today and the capsule opens on Dec 19, 2027', async () => {
  const { FUTURE, getStop, CAPSULE_OPENS, HEART_ROOMS } = await import('../src/data.js');
  assert.equal(getStop('future'), FUTURE);
  assert.ok(FUTURE.photos.includes('capsule'));
  assert.ok(!HEART_ROOMS.includes('future'));
  assert.equal(new Date(CAPSULE_OPENS).toISOString(), '2027-12-18T16:00:00.000Z');
});
