import test from 'node:test';
import assert from 'node:assert/strict';
import {getDoomsdayTickProfile} from './audioLogic';

test('getDoomsdayTickProfile alternates between heavy mechanical tick and tock', () => {
  const step0 = getDoomsdayTickProfile(0);
  const step1 = getDoomsdayTickProfile(1);
  const step2 = getDoomsdayTickProfile(2);

  assert.equal(step0.phase, 'tick');
  assert.equal(step1.phase, 'tock');
  assert.equal(step2.phase, 'tick');
  assert.ok(step0.transientHz > step1.transientHz);
  assert.ok(step0.bodyHz > step1.bodyHz);
  assert.ok(step0.subHz > step1.subHz);
});
