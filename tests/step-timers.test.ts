import { describe, expect, it } from 'vitest';
import { extractStepDurations, formatCountdown } from '../src/utils/step-timers.js';

function secondsIn(text: string, lang = 'en'): number[] {
  return extractStepDurations(text, lang).map(({ seconds }) => seconds);
}

describe('extractStepDurations', () => {
  it.each([
    ['Bake for 20 minutes.', 'en', [1200]],
    ['Cuire 1 h 30 min à couvert.', 'fr', [5400]],
    ['Simmer 1.5 hours', 'en', [5400]],
    ['Laisser reposer 1,5 heures', 'fr', [5400]],
    ['Fry 5 minutes, then bake 1 hour', 'en', [300, 3600]],
    ['Wait 5 minutes, stir, wait 5 minutes', 'en', [300]],
    ['Preheat the oven to 180 degrees', 'en', []],
    ['Rest for 48 hours', 'en', []],
  ])('reads "%s" in %s', (text, lang, expected) => {
    expect(secondsIn(text, lang)).toEqual(expected);
  });

  it('uses the upper bound of a range and keeps its text as the label', () => {
    expect(extractStepDurations('Boil 10-12 minutes', 'en')).toEqual([{ seconds: 720, label: '10-12 minutes' }]);
  });

  it('accepts a missing text', () => {
    expect(extractStepDurations(undefined, 'en')).toEqual([]);
  });

  it.fails.each([
    ['Cuire 1h30', 'fr', [5400]],
    ['Bake 1 1/2 hours', 'en', [5400]],
    ['Cuire ½ heure', 'fr', [1800]],
    ['Cuire 10 mn', 'fr', [600]],
    ['Blend for 30 seconds', 'en', [30]],
  ])('A09: reads "%s" in %s', (text, lang, expected) => {
    expect(secondsIn(text, lang)).toEqual(expected);
  });
});

describe('formatCountdown', () => {
  it.each([
    [-5, '0:00'],
    [65, '1:05'],
    [3661, '1:01:01'],
  ])('formats %i seconds', (seconds, expected) => {
    expect(formatCountdown(seconds)).toBe(expected);
  });
});
