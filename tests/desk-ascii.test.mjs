import test from 'node:test';
import assert from 'node:assert/strict';
import { toAscii } from '../scripts/desk-ascii.mjs';

function gray(...values) {
  return Uint8Array.from(values.flatMap((value) => [value, value, value]));
}

test('flat cells progress from empty shadows to dense highlights', () => {
  const tones = [0, 20, 60, 255].map((v) => toAscii(gray(v), 1, 1, 1, 1).trimEnd());
  assert.deepEqual(tones, ['', '.', '*', 'H']);
  const frame = gray(0, 0, 0, 255, 255, 255);
  assert.equal(toAscii(frame, 3, 2, 3, 2), '\nHHH\n');
  assert.equal(toAscii(Uint8Array.of(145, 160, 255), 1, 1, 1, 1), '@\n');
  assert.equal(toAscii(Uint8Array.of(255, 180, 105), 1, 1, 1, 1), 'W\n');
});

test('the orientation of a light edge determines its ASCII stroke', () => {
  for (const [pixels, stroke] of [
    [[0, 128, 0, 128], '|'], [[0, 0, 128, 128], '='],
    [[0, 64, 64, 128], '/'], [[64, 128, 0, 64], '\\'],
  ]) {
    assert.equal(toAscii(gray(...pixels), 2, 2, 1, 1), stroke + '\n');
  }
});

test('the converter rejects inconsistent RGB lengths and invalid grid sizes', () => {
  for (const dims of [[2, 2, 1, 1], [1, 1, 0, 1], [1, 1, 1, 2], [1, 1, .5, 1], [1, NaN, 1, 1]]) {
    assert.throws(() => toAscii(gray(0), ...dims), RangeError);
  }
});
