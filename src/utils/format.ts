import type { EntryType, RecipeIngredient, RecipeLike, RecipeUnit } from '../types.js';
import { ENTRY_TYPES } from '../types.js';
import { parseWholeDuration } from './duration-parser.js';
import { localizeForLang } from './translate.js';

const FRACTIONS: readonly [number, string][] = [
  [0.125, '⅛'],
  [0.25, '¼'],
  [1 / 3, '⅓'],
  [0.375, '⅜'],
  [0.5, '½'],
  [0.625, '⅝'],
  [2 / 3, '⅔'],
  [0.75, '¾'],
  [0.875, '⅞'],
];

const FRACTION_TOLERANCE = 0.02;

export function formatTime(time: string | null, lang: string = 'en'): string {
  const text = time?.replace(/\s+/g, ' ').trim() ?? '';
  const seconds = parseWholeDuration(text, lang);
  return seconds && seconds % 60 === 0 ? formatDuration(seconds, lang) : text;
}

export function formatDuration(seconds: number, lang: string = 'en'): string {
  const totalMinutes = Math.round(seconds / 60);
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  const parts: string[] = [];
  if (hours) parts.push(`${hours} ${localizeForLang(lang, 'time.hour_short')}`);
  if (minutes || !hours) parts.push(`${minutes} ${localizeForLang(lang, 'time.minute_short')}`);
  return parts.join(' ');
}

const SPOKEN_DURATION_UNITS = [
  { seconds: 3600, singular: 'time.hour', plural: 'time.hours' },
  { seconds: 60, singular: 'time.minute', plural: 'time.minutes' },
  { seconds: 1, singular: 'time.second', plural: 'time.seconds' },
] as const;

export function formatSpokenDuration(totalSeconds: number, lang: string = 'en'): string {
  let remaining = Math.max(0, Math.round(totalSeconds));
  const parts: string[] = [];
  for (const unit of SPOKEN_DURATION_UNITS) {
    const count = Math.floor(remaining / unit.seconds);
    remaining -= count * unit.seconds;
    if (count) parts.push(`${count} ${localizeForLang(lang, count === 1 ? unit.singular : unit.plural)}`);
  }
  return parts.join(' ') || `0 ${localizeForLang(lang, 'time.seconds')}`;
}

export type RecipeTimeKind = 'prep' | 'perform' | 'total';

type RecipeTimes = Partial<Record<`${RecipeTimeKind}_time`, string | null> & Record<`${RecipeTimeKind}_time_seconds`, number | null>>;

export function formatRecipeTime(recipe: RecipeTimes, kind: RecipeTimeKind, lang: string = 'en'): string {
  const seconds = recipe[`${kind}_time_seconds`];
  if (seconds && seconds > 0) return formatDuration(seconds, lang);
  return formatTime(recipe[`${kind}_time`] ?? null, lang);
}

export function recipeYieldCount(recipe: Pick<RecipeLike, 'recipe_yield' | 'recipe_yield_quantity'>): number {
  const quantity = recipe.recipe_yield_quantity ?? 0;
  if (quantity > 0) return quantity;
  const leading = recipe.recipe_yield?.trim().match(/^\d+(?:[.,]\d+)?/)?.[0];
  return leading ? Number(leading.replace(',', '.')) : 0;
}

export function formatRecipeYield(recipe: Pick<RecipeLike, 'recipe_yield' | 'recipe_yield_quantity'>): string {
  const text = recipe.recipe_yield?.trim() ?? '';
  const quantity = recipe.recipe_yield_quantity ?? 0;
  if (!text) return '';
  return quantity > 0 && !text.startsWith(String(quantity)) ? `${quantity} ${text}` : text;
}

export function getEntryTypeLabel(entryType?: string, lang: string = 'en'): string {
  if (!entryType) return '';
  const key = `common.${entryType}`;
  const label = localizeForLang(lang, key);
  return label !== key ? label : entryType.toUpperCase();
}

export function entryTypeOptions(localize: (key: string) => string): { value: EntryType; label: string }[] {
  return ENTRY_TYPES.map((value) => ({ value, label: localize(`common.${value}`) }));
}

function formatDecimal(n: number, lang: string): string {
  const precision = n < 0.1 ? { maximumSignificantDigits: 2 } : { maximumFractionDigits: 2 };
  return new Intl.NumberFormat(lang, { ...precision, useGrouping: false }).format(n);
}

function formatQuantity(n: number, lang: string, allowFractions: boolean): string {
  if (!allowFractions) return formatDecimal(n, lang);
  const whole = Math.floor(n);
  const decimal = n - whole;
  if (whole > 0 && decimal < FRACTION_TOLERANCE) return String(whole);
  const match = FRACTIONS.find(([val]) => Math.abs(decimal - val) < FRACTION_TOLERANCE);
  if (match) return whole > 0 ? `${whole} ${match[1]}` : match[1];
  return formatDecimal(n, lang);
}

function getUnitName(unit: RecipeUnit | string | null | undefined, plural: boolean): string {
  if (!unit) return '';
  if (typeof unit === 'string') {
    if (unit.trimStart().startsWith('{')) {
      try {
        const parsed = JSON.parse(unit) as Partial<RecipeUnit> & { useAbbreviation?: boolean };
        const useAbbrev = parsed.use_abbreviation ?? parsed.useAbbreviation;
        if (useAbbrev && parsed.abbreviation) return parsed.abbreviation;
        return parsed.name ?? '';
      } catch {
        const useAbbrev = /['"]use_abbreviation['"]\s*:\s*True/.test(unit) || /'useAbbreviation'\s*:\s*True/.test(unit);
        if (useAbbrev) {
          const abbrevMatch = unit.match(/['"]abbreviation['"]\s*:\s*'([^']+)'/);
          if (abbrevMatch?.[1]) return abbrevMatch[1];
        }
        const nameMatch = unit.match(/['"]name['"]\s*:\s*'([^']*)'/);
        return nameMatch?.[1] ?? '';
      }
    }
    return unit;
  }
  const abbreviation = (plural && unit.plural_abbreviation) || unit.abbreviation;
  if (unit.use_abbreviation && abbreviation) return abbreviation;
  return (plural && unit.plural_name) || (unit.name ?? '');
}

function allowsFractions(unit: RecipeIngredient['unit']): boolean {
  return !unit || typeof unit === 'string' || unit.fraction !== false;
}

function usesPluralFood(quantity: number, hasUnit: boolean, lang: string): boolean {
  if (quantity > 0 && quantity <= 1) return false;
  return !hasUnit || !lang.startsWith('en');
}

function getFoodName(food: RecipeIngredient['food'], plural: boolean): string {
  return (plural && food?.plural_name) || (food?.name ?? '');
}

export function formatIngredientText(ing: RecipeIngredient, scale: number = 1, appendNote: boolean = true, lang: string = 'en'): string {
  const quantity = (ing.quantity ?? 0) * scale;
  const name = ing.food?.name ?? ing.referenced_recipe?.name;
  if (!quantity && !name) return ing.note || ing.display || '';

  const unitName = quantity ? getUnitName(ing.unit, quantity > 1) : '';
  const foodName = ing.food ? getFoodName(ing.food, usesPluralFood(quantity, !!unitName, lang)) : (name ?? '');
  const text = [quantity ? formatQuantity(quantity, lang, allowsFractions(ing.unit)) : '', unitName, foodName].filter(Boolean).join(' ');
  if (!appendNote || !ing.note) return text;
  return foodName ? `${text} (${ing.note})` : `${text} ${ing.note}`;
}
