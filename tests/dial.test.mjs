import { test } from 'node:test';
import assert from 'node:assert/strict';
import { indexFromOffset } from '../js/dial.js';

test('rounds and clamps offsets to a stop', () => {
  assert.equal(indexFromOffset(0, 100, 11), 0);
  assert.equal(indexFromOffset(149, 100, 11), 1);
  assert.equal(indexFromOffset(151, 100, 11), 2);
  assert.equal(indexFromOffset(-500, 100, 11), 0);
  assert.equal(indexFromOffset(99999, 100, 11), 10);
});
