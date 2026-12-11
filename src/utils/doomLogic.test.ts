import assert from 'node:assert/strict';
import test from 'node:test';
import {
  computeDoomApparitionEnvelope,
  computeNextMaskDelayMs,
  DOOM_APPARITION_DURATION_MS,
  DOOM_THEME_SEQUENCE,
  getDoomThemeNote,
  MAX_MASK_INTERVAL_MS,
  MIN_MASK_INTERVAL_MS,
} from './doomLogic';

test('getDoomThemeNote wraps cleanly across motif steps', () => {
  const first = getDoomThemeNote(0);
  const wrapped = getDoomThemeNote(DOOM_THEME_SEQUENCE.length);
  const negative = getDoomThemeNote(-1);

  assert.equal(wrapped.leadHz, first.leadHz);
  assert.equal(negative.leadHz, DOOM_THEME_SEQUENCE[DOOM_THEME_SEQUENCE.length - 1].leadHz);
});

test('computeDoomApparitionEnvelope rises, flashes lightning, and ends at 5 seconds', () => {
  assert.equal(DOOM_APPARITION_DURATION_MS, 5000);

  const start = computeDoomApparitionEnvelope(0);
  assert.equal(start.active, true);
  assert.equal(start.faceOpacity, 0);

  const flashPeak = computeDoomApparitionEnvelope(DOOM_APPARITION_DURATION_MS * 0.08);
  assert.equal(flashPeak.active, true);
  assert.ok(flashPeak.lightningFlash > 0.8);

  const midHold = computeDoomApparitionEnvelope(DOOM_APPARITION_DURATION_MS * 0.5);
  assert.equal(midHold.active, true);
  assert.equal(midHold.faceOpacity, 1);

  const done = computeDoomApparitionEnvelope(DOOM_APPARITION_DURATION_MS);
  assert.equal(done.active, false);
  assert.equal(done.faceOpacity, 0);
});

test('computeNextMaskDelayMs bounds random apparition intervals cleanly', () => {
  assert.equal(computeNextMaskDelayMs(0), MIN_MASK_INTERVAL_MS);
  assert.equal(computeNextMaskDelayMs(1), MAX_MASK_INTERVAL_MS);
  const mid = computeNextMaskDelayMs(0.5);
  assert.ok(mid > MIN_MASK_INTERVAL_MS && mid < MAX_MASK_INTERVAL_MS);
});
