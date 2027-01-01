import { describe, expect, it } from 'vitest';
import type { RecipeIngredient } from '../src/types.js';
import {
  formatDuration,
  formatIngredientText,
  formatRecipeTime,
  formatRecipeYield,
  formatSpokenDuration,
  formatTime,
  getEntryTypeLabel,
  recipeYieldCount,
} from '../src/utils/format.js';

function ingredient(values: Record<string, unknown>): RecipeIngredient {
  return values;
}

describe('formatTime', () => {
  it.each([
    ['30 minutes', 'en', '30 min'],
    ['2 hours', 'en', '2 h'],
    ['1 hour 30 minutes', 'en', '1 h 30 min'],
    ['1 hour 30 min', 'en', '1 h 30 min'],
    ['1.5 hours', 'en', '1 h 30 min'],
    ['1 1/2 hours', 'en', '1 h 30 min'],
    ['1 heure 15 minutes', 'fr', '1 h 15 min'],
    ['1h30', 'fr', '1 h 30 min'],
    ['30 minutes', 'fr', '30 min'],
  ])('formats %s in %s', (time, lang, expected) => {
    expect(formatTime(time, lang)).toBe(expected);
  });

  it.each(['Overnight', '10-15 minutes', 'about 30 minutes', '1 day 2 hours', '45 seconds', '30'])('keeps "%s" as written', (time) => {
    expect(formatTime(time, 'en')).toBe(time);
  });

  it('accepts a missing time', () => {
    expect(formatTime(null, 'en')).toBe('');
  });
});

describe('formatDuration', () => {
  it.each([
    [0, '0 min'],
    [1800, '30 min'],
    [3600, '1 h'],
    [5400, '1 h 30 min'],
  ])('formats %i seconds', (seconds, expected) => {
    expect(formatDuration(seconds)).toBe(expected);
  });
});

describe('formatSpokenDuration', () => {
  it.each([
    [0, 'en', '0 seconds'],
    [1, 'en', '1 second'],
    [5400, 'en', '1 hour 30 minutes'],
    [3661, 'fr', '1 heure 1 minute 1 seconde'],
  ])('spells out %i seconds in %s', (seconds, lang, expected) => {
    expect(formatSpokenDuration(seconds, lang)).toBe(expected);
  });
});

describe('formatRecipeTime', () => {
  it('prefers the duration in seconds', () => {
    expect(formatRecipeTime({ prep_time: '10 minutes', prep_time_seconds: 1200 }, 'prep')).toBe('20 min');
  });

  it('falls back to the text', () => {
    expect(formatRecipeTime({ prep_time: '10 minutes', prep_time_seconds: null }, 'prep')).toBe('10 min');
  });
});

describe('recipe yield', () => {
  it('counts servings from the quantity or the leading number of the text', () => {
    expect(recipeYieldCount({ recipe_yield: '8 buns', recipe_yield_quantity: 6 })).toBe(6);
    expect(recipeYieldCount({ recipe_yield: '1,5 litre', recipe_yield_quantity: 0 })).toBe(1.5);
    expect(recipeYieldCount({ recipe_yield: 'a few', recipe_yield_quantity: 0 })).toBe(0);
  });

  it('does not repeat a quantity already present in the text', () => {
    expect(formatRecipeYield({ recipe_yield: 'buns', recipe_yield_quantity: 8 })).toBe('8 buns');
    expect(formatRecipeYield({ recipe_yield: '8 buns', recipe_yield_quantity: 8 })).toBe('8 buns');
  });
});

describe('getEntryTypeLabel', () => {
  it('translates known types and keeps unknown ones readable', () => {
    expect(getEntryTypeLabel('dinner', 'fr-CA')).toBe('Souper');
    expect(getEntryTypeLabel('brunch', 'en')).toBe('BRUNCH');
    expect(getEntryTypeLabel(undefined, 'en')).toBe('');
  });
});

describe('formatIngredientText', () => {
  const flour = ingredient({ quantity: 200, unit: { name: 'gram', abbreviation: 'g', use_abbreviation: true }, food: { name: 'flour' }, note: 'sifted' });

  it('joins quantity, unit, food and note', () => {
    expect(formatIngredientText(flour)).toBe('200 g flour (sifted)');
    expect(formatIngredientText(flour, 1.5, false)).toBe('300 g flour');
  });

  it('displays common fractions', () => {
    expect(formatIngredientText(ingredient({ quantity: 1.5, unit: { name: 'cup' }, food: { name: 'milk' } }))).toBe('1 ½ cup milk');
  });

  it('formats decimals in the requested language', () => {
    expect(formatIngredientText(ingredient({ quantity: 1.45, unit: { name: 'kg' }, food: { name: 'boeuf' } }), 1, true, 'fr')).toBe(`${new Intl.NumberFormat('fr').format(1.45)} kg boeuf`);
  });

  it('shows the free text of an unparsed ingredient', () => {
    expect(formatIngredientText(ingredient({ quantity: 0, note: '2 handfuls of spinach' }))).toBe('2 handfuls of spinach');
    expect(formatIngredientText(ingredient({ quantity: null, display: 'salt' }))).toBe('salt');
  });

  it('ignores an empty note', () => {
    expect(formatIngredientText(ingredient({ quantity: 0, note: '', display: 'salt' }))).toBe('salt');
  });

  it('joins the free text directly when there is no food', () => {
    expect(formatIngredientText(ingredient({ quantity: 2, unit: { name: 'cup' }, note: 'flour' }))).toBe('2 cup flour');
  });

  it.each([
    [0.01, '0.01 kg yeast'],
    [0.004, '0.004 kg yeast'],
  ])('does not round %d down to zero', (quantity, expected) => {
    expect(formatIngredientText(ingredient({ quantity, unit: { name: 'kg' }, food: { name: 'yeast' } }))).toBe(expected);
  });

  it('displays decimals when the unit does not allow fractions', () => {
    const butter = { quantity: 0.25, food: { name: 'butter' } };
    expect(formatIngredientText(ingredient({ ...butter, unit: { name: 'kg', fraction: false } }))).toBe('0.25 kg butter');
    expect(formatIngredientText(ingredient({ ...butter, unit: { name: 'cup', fraction: true } }))).toBe('¼ cup butter');
  });

  describe('plurals', () => {
    const egg = { name: 'egg', plural_name: 'eggs' };
    const cup = { name: 'cup', plural_name: 'cups', abbreviation: 'c', plural_abbreviation: 'cs' };

    it('follows the scaled quantity', () => {
      expect(formatIngredientText(ingredient({ quantity: 1, food: egg }))).toBe('1 egg');
      expect(formatIngredientText(ingredient({ quantity: 1, food: egg }), 3)).toBe('3 eggs');
      expect(formatIngredientText(ingredient({ quantity: 4, food: egg }), 0.25)).toBe('1 egg');
    });

    it('applies to the unit and its abbreviation', () => {
      expect(formatIngredientText(ingredient({ quantity: 2, unit: cup, food: { name: 'milk' } }))).toBe('2 cups milk');
      expect(formatIngredientText(ingredient({ quantity: 2, unit: { ...cup, use_abbreviation: true }, food: { name: 'milk' } }))).toBe('2 cs milk');
    });

    it('handles the food after a unit like Mealie does in each language', () => {
      const potatoes = { quantity: 200, unit: { name: 'g' }, food: { name: 'pomme de terre', plural_name: 'pommes de terre' } };
      expect(formatIngredientText(ingredient(potatoes), 1, true, 'fr')).toBe('200 g pommes de terre');
      expect(formatIngredientText(ingredient(potatoes), 1, true, 'en')).toBe('200 g pomme de terre');
    });
  });
});
