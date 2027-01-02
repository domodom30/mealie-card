import type { RecipeNutrition } from '../types';

interface NutritionRow {
  labelKey: string;
  value: string;
}

const NUTRIENTS: readonly { key: keyof RecipeNutrition; labelKey: string; unit: string }[] = [
  { key: 'calories', labelKey: 'dialog.calories', unit: 'kcal' },
  { key: 'fat_content', labelKey: 'dialog.fat', unit: 'g' },
  { key: 'saturated_fat_content', labelKey: 'dialog.saturated_fat', unit: 'g' },
  { key: 'unsaturated_fat_content', labelKey: 'dialog.unsaturated_fat', unit: 'g' },
  { key: 'trans_fat_content', labelKey: 'dialog.trans_fat', unit: 'g' },
  { key: 'carbohydrate_content', labelKey: 'dialog.carbohydrates', unit: 'g' },
  { key: 'sugar_content', labelKey: 'dialog.sugar', unit: 'g' },
  { key: 'fiber_content', labelKey: 'dialog.fiber', unit: 'g' },
  { key: 'protein_content', labelKey: 'dialog.protein', unit: 'g' },
  { key: 'sodium_content', labelKey: 'dialog.sodium', unit: 'mg' },
  { key: 'cholesterol_content', labelKey: 'dialog.cholesterol', unit: 'mg' },
];

const PLAIN_NUMBER_PATTERN = /^\d+(\.\d+|,\d{1,2})?$/;
const DIGITS_ONLY_PATTERN = /^[\d.,\s]+$/;

function formatNutrient(raw: string, unit: string, language: string): string {
  if (PLAIN_NUMBER_PATTERN.test(raw)) {
    return `${new Intl.NumberFormat(language, { maximumFractionDigits: 2 }).format(Number(raw.replace(',', '.')))} ${unit}`;
  }
  return DIGITS_ONLY_PATTERN.test(raw) ? `${raw} ${unit}` : raw;
}

export function nutritionRows(nutrition: RecipeNutrition | null | undefined, language: string): NutritionRow[] {
  return NUTRIENTS.flatMap(({ key, labelKey, unit }) => {
    const raw = String(nutrition?.[key] ?? '').trim();
    return raw ? [{ labelKey, value: formatNutrient(raw, unit, language) }] : [];
  });
}
