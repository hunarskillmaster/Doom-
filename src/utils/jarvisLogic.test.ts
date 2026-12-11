import test from 'node:test';
import assert from 'node:assert/strict';
import {resolveLocalArchiveAnswer} from './jarvisLogic';

test('resolveLocalArchiveAnswer returns Doctor Doom lore for Doom queries', () => {
  const answer = resolveLocalArchiveAnswer('Who is Doctor Doom in Latveria?');
  assert.match(answer, /VICTOR VON DOOM/i);
  assert.match(answer, /Earth-828/i);
});

test('resolveLocalArchiveAnswer returns release date and IMAX details for showtime queries', () => {
  const answer = resolveLocalArchiveAnswer('When are Avengers Doomsday showtimes in IMAX?');
  assert.match(answer, /December 18, 2026/i);
  assert.match(answer, /IMAX/i);
});

test('resolveLocalArchiveAnswer returns incursion vectors for multiverse queries', () => {
  const answer = resolveLocalArchiveAnswer('Which universes are colliding in the incursion?');
  assert.match(answer, /616/);
  assert.match(answer, /828/);
  assert.match(answer, /10005/);
});

test('resolveLocalArchiveAnswer returns full hero roster details for X-Men and Fantastic Four queries', () => {
  const answer = resolveLocalArchiveAnswer('Tell me about Magneto, Gambit, and The Thing in the roster');
  assert.match(answer, /Magneto/i);
  assert.match(answer, /Gambit/i);
  assert.match(answer, /The Thing/i);
});

