import { describe, expect, it } from 'vitest';
import type { RecipeIngredient } from '../src/types.js';
import { formatIngredientText } from '../src/utils/format.js';
import { expandSubRecipes, ingredientPayload } from '../src/utils/shopping-ingredients.js';

const MILK = { food_id: 'milk', name: 'milk' } as RecipeIngredient['food'];

describe('ingredientPayload', () => {
  it('scales the quantity and keeps the food, the unit and the note', () => {
    expect(ingredientPayload({ quantity: 1.5, unit: { unit_id: 'cup', name: 'cup' }, food: MILK, note: 'warm' }, 2)).toEqual({
      food_id: 'milk',
      unit_id: 'cup',
      note: 'warm',
      quantity: 3,
    });
  });

  it('leaves the unit out without a quantity, like Mealie', () => {
    expect(ingredientPayload({ quantity: null, unit: { unit_id: 'cup', name: 'cup' }, food: MILK }, 2)).toEqual({ food_id: 'milk', quantity: 0 });
  });

  it.each<[string, RecipeIngredient]>([
    ['a unit without identifier', { quantity: 1, unit: { name: 'cup' }, food: MILK }],
    ['a unit given as text', { quantity: 1, unit: 'cup', food: MILK }],
    ['a food without identifier', { quantity: 1, food: { name: 'milk' } as RecipeIngredient['food'] }],
    ['neither food nor note', { quantity: 1, display: '1 thing' }],
  ])('falls back to text with %s', (_, ingredient) => {
    expect(ingredientPayload(ingredient, 1)).toBeNull();
  });
});

describe('expandSubRecipes', () => {
  const dough = { name: 'Dough', ingredients: [{ quantity: 200, note: 'flour' }, { quantity: null, note: 'salt' }] };

  it('replaces a sub-recipe with its scaled ingredients', () => {
    expect(expandSubRecipes([{ quantity: 2, referenced_recipe: dough }, { quantity: 1, food: MILK }])).toEqual([
      { quantity: 400, note: 'flour' },
      { quantity: 0, note: 'salt' },
      { quantity: 1, food: MILK },
    ]);
  });

  it('names a sub-recipe whose ingredients are unknown', () => {
    const [ingredient] = expandSubRecipes([{ quantity: 2, referenced_recipe: { name: 'Dough' } }]);
    expect(ingredientPayload(ingredient, 1)).toBeNull();
    expect(formatIngredientText(ingredient)).toBe('2 Dough');
  });
});
