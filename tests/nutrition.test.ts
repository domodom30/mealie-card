import { describe, expect, it } from 'vitest';
import { nutritionRows } from '../src/utils/nutrition.js';

describe('nutritionRows', () => {
  it('adds the unit Mealie uses and formats the numbers', () => {
    const rows = nutritionRows({ calories: '2295', fat_content: '125.6', sodium_content: '3100.0', cholesterol_content: '55' }, 'en');
    expect(rows).toEqual([
      { labelKey: 'dialog.calories', value: '2,295 kcal' },
      { labelKey: 'dialog.fat', value: '125.6 g' },
      { labelKey: 'dialog.sodium', value: '3,100 mg' },
      { labelKey: 'dialog.cholesterol', value: '55 mg' },
    ]);
  });

  it.each([
    ['12,5', '12.5 g'],
    ['1,200', '1,200 g'],
    ['12 g', '12 g'],
    ['about 12 grams', 'about 12 grams'],
    ['0', '0 g'],
  ])('shows %s as %s', (protein_content, value) => {
    expect(nutritionRows({ protein_content }, 'en')).toEqual([{ labelKey: 'dialog.protein', value }]);
  });

  it.each([undefined, null, {}, { calories: null, fat_content: '  ' }])('returns nothing for %o', (nutrition) => {
    expect(nutritionRows(nutrition, 'en')).toEqual([]);
  });
});
