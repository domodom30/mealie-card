import { describe, expect, it } from 'vitest';
import { extractStepDurations, formatCountdown, stepTimerSuggestions } from '../src/utils/step-timers.js';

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

  it.each([
    ['Cuire 1h30', 'fr', [5400]],
    ['Cuire 1 h 30 à 180 °C.', 'fr', [5400]],
    ['Cuire 1h30min', 'fr', [5400]],
    ['Bake 1 1/2 hours', 'en', [5400]],
    ['Bake 1½ hours', 'en', [5400]],
    ['Cuire ½ heure', 'fr', [1800]],
    ['Cuire 3/4 heure', 'fr', [2700]],
    ['Cuire 10 mn', 'fr', [600]],
    ['Blend for 30 seconds', 'en', [30]],
    ['Mixer 1 min 30 s', 'fr', [90]],
    ['Blend 1 minute 30 seconds', 'en', [90]],
    ['30 Minuten kochen, 1 Std 15 Min backen', 'de', [1800, 4500]],
    ['Gotować 10 minut, potem 5 godzin', 'pl', [600, 18000]],
    ['Se fierbe 20 de minute', 'ro', [1200]],
    ['Koka i 2 timmar', 'sv', [7200]],
    ['Bag i 1 time 10 minutter', 'da', [4200]],
    ['Kook 2 uur', 'nl', [7200]],
    ['Cuocere per 1 ora', 'it', [3600]],
    ['Hornear 45 minutos', 'es', [2700]],
  ])('reads "%s" in %s', (text, lang, expected) => {
    expect(secondsIn(text, lang)).toEqual(expected);
  });

  it.each([
    ['Cuire 1 h 30 g de sel', 'fr', [3600]],
    ['Cuire 1 h 10-15 min', 'fr', [4500]],
    ['Mix with 30 g of sugar', 'en', []],
    ['Add 2 servings', 'en', []],
    ['Mix.10 minutes', 'en', [600]],
    ['Bake 1.2.3 hours', 'en', []],
    ['Bake 1/0 hour', 'en', []],
  ])('is not misled by "%s" in %s', (text, lang, expected) => {
    expect(secondsIn(text, lang)).toEqual(expected);
  });
});

describe('stepTimerSuggestions', () => {
  it('puts the duration set in Mealie first', () => {
    expect(stepTimerSuggestions({ text: 'Rest 5 minutes', duration_seconds: 5400 }, 'en')).toEqual([
      { seconds: 5400, label: '1 h 30 min' },
      { seconds: 300, label: '5 minutes' },
    ]);
    expect(stepTimerSuggestions({ text: 'Stir', duration_seconds: 90 }, 'en')).toEqual([{ seconds: 90, label: '1:30' }]);
  });

  it('does not repeat a duration found in the text', () => {
    expect(stepTimerSuggestions({ text: 'Rest 5 minutes', duration_seconds: 300 }, 'en')).toEqual([{ seconds: 300, label: '5 minutes' }]);
  });

  it('ignores a missing duration', () => {
    expect(stepTimerSuggestions({ text: 'Stir', duration_seconds: null }, 'en')).toEqual([]);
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
