import type { HomeAssistant } from '../types';
import { MEALIE_DOMAIN } from '../config.card.js';

export type MealieFeature =
  | 'shopping_list'
  | 'add_whole_recipe'
  | 'add_ingredient'
  | 'interactive_rating'
  | 'favorites'
  | 'import_recipe'
  | 'random_mealplan'
  | 'edit_mealplan'
  | 'delete_mealplan';

type ServiceRef = readonly [domain: string, service: string];

const ADD_WHOLE_RECIPE: ServiceRef = [MEALIE_DOMAIN, 'add_recipe_to_shopping_list'];
const ADD_INGREDIENT: ServiceRef = [MEALIE_DOMAIN, 'add_ingredient'];

const FEATURE_SERVICES: Record<MealieFeature, readonly ServiceRef[]> = {
  shopping_list: [ADD_WHOLE_RECIPE, ADD_INGREDIENT, ['todo', 'add_item']],
  add_whole_recipe: [ADD_WHOLE_RECIPE],
  add_ingredient: [ADD_INGREDIENT],
  interactive_rating: [[MEALIE_DOMAIN, 'rate_recipe']],
  favorites: [[MEALIE_DOMAIN, 'add_recipe_favorite']],
  import_recipe: [[MEALIE_DOMAIN, 'import_recipe']],
  random_mealplan: [[MEALIE_DOMAIN, 'set_random_mealplan']],
  edit_mealplan: [[MEALIE_DOMAIN, 'update_mealplan']],
  delete_mealplan: [[MEALIE_DOMAIN, 'delete_mealplan']],
};

export function isFeatureSupported(hass: HomeAssistant | undefined, feature: MealieFeature): boolean {
  return FEATURE_SERVICES[feature].some(([domain, service]) => !!hass?.services?.[domain]?.[service]);
}
