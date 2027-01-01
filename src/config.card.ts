import type {
  MealieRecipeCardConfig,
  MealieMealplanCardConfig,
  MealieShoppingListCardConfig,
  DisplayOptions,
  BaseMealieCardConfig,
  MealplanCardAction,
  PressAction,
  RecipeCardAction,
} from './types';

export const MEALIE_DOMAIN = 'mealie';
export const DEFAULT_RESULT_LIMIT = 9999;

export const FAVORITES_FETCH_LIMIT = 9999;
export const ADD_RECIPE_RESULT_LIMIT = 30;
export const MAX_PAGE_SIZE = 100;
export const NEW_CARD_PAGE_SIZE = 24;
export const SEARCH_DEBOUNCE_MS = 300;
export const DEFAULT_RECIPE_TAP_ACTION: PressAction<RecipeCardAction> = 'view_recipe';
export const DEFAULT_RECIPE_HOLD_ACTION: PressAction<RecipeCardAction> = 'add_to_mealplan';
export const DEFAULT_MEALPLAN_TAP_ACTION: PressAction<MealplanCardAction> = 'view_recipe';
export const DEFAULT_MEALPLAN_HOLD_ACTION: PressAction<MealplanCardAction> = 'edit_mealplan';
export const DEFAULT_DOUBLE_TAP_ACTION = 'none' satisfies PressAction;

const COMMON_DISPLAY_DEFAULTS: DisplayOptions = {
  show_image: false,
  show_rating: false,
  show_servings: false,
  show_prep_time: true,
  show_total_time: true,
  show_perform_time: true,
  show_description: false,
  show_categories: false,
  show_tags: false,
};

export const DEFAULT_MEALIE_GROUP_SLUG = 'home';

const COMMON_BASE_DEFAULTS: Pick<BaseMealieCardConfig, 'url' | 'recipe_view' | 'mealie_group_slug'> = {
  url: '',
  recipe_view: 'dialog',
  mealie_group_slug: DEFAULT_MEALIE_GROUP_SLUG,
};

export const DEFAULT_MEALPLAN_CONFIG: Partial<MealieMealplanCardConfig> = {
  type: 'custom:mealie-mealplan-card',
  entry_types: [],
  recipes_layout: 'vertical',
  days_layout: 'vertical',
  day_header_format: 'long',
  day_offset: 0,
  recipes_columns: 2,
  days_columns: 2,
  show_add_recipe_button: true,
  show_random_button: true,
  show_note_button: true,
  show_navigation: false,
  show_plan_shopping_button: false,
  show_recipe_menu: true,
  show_view_recipe_button: true,
  show_shopping_list_button: true,
  show_edit_mealplan_button: true,
  show_delete_mealplan_button: true,
  default_shopping_list_id: '',
  recipe_tap_action: DEFAULT_MEALPLAN_TAP_ACTION,
  recipe_hold_action: DEFAULT_MEALPLAN_HOLD_ACTION,
  recipe_double_tap_action: DEFAULT_DOUBLE_TAP_ACTION,
  ...COMMON_DISPLAY_DEFAULTS,
  ...COMMON_BASE_DEFAULTS,
};

export const DEFAULT_RECIPE_CONFIG: Partial<MealieRecipeCardConfig> = {
  type: 'custom:mealie-recipe-card',
  result_limit: DEFAULT_RESULT_LIMIT,
  show_search: false,
  show_favorites_only: false,
  show_favorite: false,
  show_import_button: false,
  show_category_filters: false,
  show_tag_filters: false,
  show_surprise_button: false,
  sort_by: 'none',
  page_size: 0,
  show_recipe_menu: true,
  show_view_recipe_button: true,
  show_add_to_mealplan_button: true,
  show_shopping_list_button: true,
  default_shopping_list_id: '',
  recipe_tap_action: DEFAULT_RECIPE_TAP_ACTION,
  recipe_hold_action: DEFAULT_RECIPE_HOLD_ACTION,
  recipe_double_tap_action: DEFAULT_DOUBLE_TAP_ACTION,
  ...COMMON_DISPLAY_DEFAULTS,
  ...COMMON_BASE_DEFAULTS,
};

export const DEFAULT_SHOPPING_LIST_CONFIG: Partial<MealieShoppingListCardConfig> = {
  type: 'custom:mealie-shopping-list-card',
  show_completed: true,
  show_add_item: true,
};

function normalizeConfig<T extends Record<string, unknown>>(config: Partial<T>, defaults: Partial<T>): T {
  const result = { ...config } as T;
  for (const key of Object.keys(defaults) as (keyof T)[]) {
    result[key] = (result[key] ?? defaults[key]) as T[keyof T];
  }
  return result;
}

export function normalizeTodayConfig(config: Partial<MealieMealplanCardConfig>): MealieMealplanCardConfig {
  return normalizeConfig(config, DEFAULT_MEALPLAN_CONFIG);
}

export function normalizeShoppingListConfig(config: Partial<MealieShoppingListCardConfig>): MealieShoppingListCardConfig {
  return normalizeConfig(config, DEFAULT_SHOPPING_LIST_CONFIG);
}

export function normalizeRecipeConfig(config: Partial<MealieRecipeCardConfig>): MealieRecipeCardConfig {
  return normalizeConfig(config, DEFAULT_RECIPE_CONFIG);
}
