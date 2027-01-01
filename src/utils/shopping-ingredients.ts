import type { HomeAssistant, RecipeIngredient } from '../types.js';
import { formatIngredientText } from './format.js';
import { addIngredientToTodoList, addTodoItem, type IngredientPayload } from './mealie-api.js';
import { isFeatureSupported } from './mealie-capabilities.js';

interface IngredientOptions {
  scale: number;
  language: string;
}

export function expandSubRecipes(ingredients: readonly RecipeIngredient[], factor = 1): RecipeIngredient[] {
  return ingredients.flatMap((ingredient) => {
    const nested = ingredient.referenced_recipe?.ingredients;
    if (nested?.length) return expandSubRecipes(nested, factor * (ingredient.quantity || 1));
    return [factor === 1 ? ingredient : { ...ingredient, quantity: (ingredient.quantity ?? 0) * factor }];
  });
}

export function ingredientPayload(ingredient: RecipeIngredient, scale: number): IngredientPayload | null {
  const quantity = (ingredient.quantity ?? 0) * scale;
  const foodId = ingredient.food?.food_id;
  const unitId = typeof ingredient.unit === 'object' ? ingredient.unit?.unit_id : undefined;
  const losesUnit = quantity > 0 && !!ingredient.unit && !unitId;
  const losesName = !foodId && (!!ingredient.food?.name || !!ingredient.referenced_recipe || !ingredient.note);
  if (losesUnit || losesName) return null;

  return {
    ...(foodId && { food_id: foodId }),
    ...(ingredient.note && { note: ingredient.note }),
    ...(quantity > 0 && unitId && { unit_id: unitId }),
    quantity,
  };
}

export async function addIngredient(hass: HomeAssistant, entityId: string, ingredient: RecipeIngredient, { scale, language }: IngredientOptions): Promise<void> {
  const payload = isFeatureSupported(hass, 'add_ingredient') ? ingredientPayload(ingredient, scale) : null;
  if (payload) {
    await addIngredientToTodoList(hass, entityId, payload);
    return;
  }
  const text = formatIngredientText(ingredient, scale, true, language).trim();
  if (text) await addTodoItem(hass, entityId, text);
}
