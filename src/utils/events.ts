export const MEALPLAN_UPDATED = 'mealie-mealplan-updated';
export const RECIPES_UPDATED = 'mealie-recipes-updated';
export const SHOPPING_LIST_UPDATED = 'mealie-shopping-list-updated';
export const RECIPE_RATED = 'mealie-recipe-rated';
export const FAVORITE_TOGGLED = 'mealie-favorite-toggled';
export const FAVORITE_SAVED = 'mealie-favorite-saved';

export type MealieSignalName = typeof MEALPLAN_UPDATED | typeof RECIPES_UPDATED | typeof SHOPPING_LIST_UPDATED;

export interface MealieEventDetail {
  [RECIPE_RATED]: { slug: string; rating: number };
  [FAVORITE_TOGGLED]: { slug: string; favorite: boolean };
  [FAVORITE_SAVED]: { slug: string; favorite: boolean };
}

export type MealieEventName = keyof MealieEventDetail;

export type Unsubscribe = () => void;

const signalRevisions: Record<MealieSignalName, number> = {
  [MEALPLAN_UPDATED]: 0,
  [RECIPES_UPDATED]: 0,
  [SHOPPING_LIST_UPDATED]: 0,
};

export function mealieSignalRevision(name: MealieSignalName): number {
  return signalRevisions[name];
}

export function emitMealieSignal(name: MealieSignalName): void {
  signalRevisions[name] += 1;
  window.dispatchEvent(new CustomEvent(name));
}

export function emitMealieEvent<K extends MealieEventName>(name: K, detail: MealieEventDetail[K]): void {
  window.dispatchEvent(new CustomEvent(name, { detail }));
}

export function subscribeMealieSignal(name: MealieSignalName, handler: () => void): Unsubscribe {
  window.addEventListener(name, handler);
  return () => window.removeEventListener(name, handler);
}

export function subscribeMealieEvent<K extends MealieEventName>(name: K, handler: (detail: MealieEventDetail[K]) => void): Unsubscribe {
  const listener = (e: Event) => handler((e as CustomEvent<MealieEventDetail[K]>).detail);
  window.addEventListener(name, listener);
  return () => window.removeEventListener(name, listener);
}
