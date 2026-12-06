import { test } from 'node:test';
import assert from 'node:assert/strict';
import { isAnniversaryDay, anniversaryYears, scoreLine, pickRounds } from '../src/components/logic.js';

test('anniversary day follows Manila time', () => {
  assert.equal(isAnniversaryDay(Date.UTC(2026, 11, 18, 16)), true);   // Dec 19, 00:00 Manila
  assert.equal(isAnniversaryDay(Date.UTC(2026, 11, 18, 15, 59)), false); // Dec 18, 23:59 Manila
  assert.equal(isAnniversaryDay(Date.UTC(2026, 11, 19, 15, 59)), true); // Dec 19, 23:59 Manila
  assert.equal(isAnniversaryDay(Date.UTC(2026, 11, 19, 16)), false);   // Dec 20 Manila
});

test('anniversary years', () => {
  assert.equal(anniversaryYears(Date.UTC(2026, 11, 19)), 1);
  assert.equal(anniversaryYears(Date.UTC(2027, 11, 19)), 2);
});

test('game rounds have 4 unique options including the answer', () => {
  const stops = Array.from({ length: 10 }, (_, i) => ({ dial: `M${i}`, photos: [`p${i}a.jpg`, `p${i}b.jpg`] }));
  const rounds = pickRounds(stops);
  assert.equal(rounds.length, 10);
  for (const r of rounds) {
    assert.equal(r.options.length, 4);
    assert.equal(new Set(r.options).size, 4);
    assert.ok(r.options.includes(r.answer));
    assert.ok(r.photo.startsWith('p'));
  }
  assert.equal(new Set(rounds.map(r => r.answer)).size, 10);
});

test('score lines', () => {
  assert.match(scoreLine(10, 10), /certified/i);
  assert.ok(scoreLine(3, 10).length > 0);
});
