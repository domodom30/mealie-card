export interface LovelaceCardConfig {
  type: string;
  [key: string]: unknown;
}

export interface HassEntityState {
  entity_id: string;
  state: string;
  attributes: Record<string, unknown>;
  last_changed: string;
  last_updated: string;
}

export interface HomeAssistant {
  states: Record<string, HassEntityState>;
  entities?: Record<string, HassEntityRegistryEntry>;
  devices?: Record<string, HassDeviceRegistryEntry>;
  services: Record<string, Record<string, unknown>>;
  locale: { language: string };
  auth: { data: { hassUrl: string } };
  callService(
    domain: string,
    service: string,
    serviceData?: Record<string, unknown>,
    target?: HassServiceTarget,
    notifyOnError?: boolean,
    returnResponse?: boolean
  ): Promise<{ response?: unknown }>;
  callWS<T>(msg: Record<string, unknown>): Promise<T>;
  connection?: {
    subscribeMessage<T>(callback: (message: T) => void, subscribeMessage: Record<string, unknown>): Promise<() => Promise<void>>;
  };
}

export interface HassServiceTarget {
  entity_id?: string | string[];
  device_id?: string | string[];
  area_id?: string | string[];
  floor_id?: string | string[];
  label_id?: string | string[];
}

export interface TimerDoneAction {
  action: 'perform-action' | 'call-service' | 'none';
  perform_action?: string;
  service?: string;
  target?: HassServiceTarget;
  data?: Record<string, unknown>;
}

export type ValueChangedEvent<T> = CustomEvent<{ value: T }>;

export const ENTRY_TYPES = ['breakfast', 'lunch', 'dinner', 'side', 'dessert', 'drink', 'snack'] as const;
export type EntryType = (typeof ENTRY_TYPES)[number];
export type LayoutType = 'horizontal' | 'vertical';
export type DayHeaderFormat = 'long' | 'short' | 'weekday';
export const RECIPE_SORT_ORDERS = ['none', 'name', 'rating', 'random'] as const;
export type RecipeSortOrder = (typeof RECIPE_SORT_ORDERS)[number];

export interface DisplayOptions {
  show_image: boolean;
  show_rating: boolean;
  show_servings: boolean;
  show_prep_time: boolean;
  show_total_time: boolean;
  show_perform_time: boolean;
  show_description: boolean;
  show_categories?: boolean;
  show_tags?: boolean;
}

export interface RecipeDetailOptions {
  show_image: boolean;
  show_rating: boolean;
  show_description: boolean;
  show_categories: boolean;
  show_tags: boolean;
  show_servings: boolean;
  show_times: boolean;
  show_ingredients: boolean;
  show_instructions: boolean;
  show_notes: boolean;
  show_nutrition: boolean;
  show_favorite: boolean;
  show_source: boolean;
}

export const RECIPE_ZONES = ['below_image', 'beside_image', 'top', 'left', 'right', 'bottom'] as const;
export type RecipeZone = (typeof RECIPE_ZONES)[number];
export const RECIPE_COLLAPSIBLE_SECTIONS = ['ingredients', 'instructions', 'notes', 'nutrition'] as const;
export type RecipeCollapsibleSection = (typeof RECIPE_COLLAPSIBLE_SECTIONS)[number];
export type RecipeElement = RecipeCollapsibleSection | 'rating' | 'favorite' | 'description' | 'categories' | 'tags' | 'source' | 'times';
export const RECIPE_IMAGE_SIZES = ['small', 'medium', 'large'] as const;
export const RECIPE_IMAGE_POSITIONS = ['left', 'right', 'top'] as const;

export interface RecipeLayoutOptions extends Partial<Record<RecipeZone, RecipeElement[]>> {
  image_size?: (typeof RECIPE_IMAGE_SIZES)[number];
  image_position?: (typeof RECIPE_IMAGE_POSITIONS)[number];
  collapsed?: RecipeCollapsibleSection[];
  max_width?: number;
}

export type RecipeViewMode = 'dialog' | 'webview' | 'browser';

export type CardActionId = 'view_recipe' | 'add_to_mealplan' | 'add_to_shopping_list' | 'edit_mealplan' | 'delete_mealplan';

export type RecipeCardAction = Extract<CardActionId, 'view_recipe' | 'add_to_mealplan' | 'add_to_shopping_list'>;

export type MealplanCardAction = Extract<CardActionId, 'view_recipe' | 'add_to_shopping_list' | 'edit_mealplan' | 'delete_mealplan'>;

export type PressAction<A extends CardActionId = CardActionId> = A | 'none';

export interface RecipeMenuOptions {
  show_recipe_menu?: boolean;
  show_view_recipe_button?: boolean;
  show_add_to_mealplan_button?: boolean;
  show_shopping_list_button?: boolean;
  show_edit_mealplan_button?: boolean;
  show_delete_mealplan_button?: boolean;
}

export interface BaseMealieCardConfig extends LovelaceCardConfig, RecipeMenuOptions {
  type: string;
  config_entry_id: string | null;
  url?: string;
  image_url?: string;
  recipe_view?: RecipeViewMode;
  recipe_details?: Partial<RecipeDetailOptions>;
  recipe_layout?: RecipeLayoutOptions;
  mealie_group_slug?: string;
  language?: string;
  recipe_tap_action?: PressAction;
  recipe_hold_action?: PressAction;
  recipe_double_tap_action?: PressAction;
  timer_done_action?: TimerDoneAction;
}

export interface MealieMealplanCardConfig extends BaseMealieCardConfig, DisplayOptions {
  type: 'custom:mealie-mealplan-card';
  entry_types?: string[];
  recipes_layout: LayoutType;
  days_layout?: LayoutType;
  day_header_format?: DayHeaderFormat;
  days_to_show?: number;
  day_offset?: number | string;
  recipes_columns?: number;
  days_columns?: number;
  show_add_recipe_button?: boolean;
  show_random_button?: boolean;
  show_note_button?: boolean;
  show_navigation?: boolean;
  show_plan_shopping_button?: boolean;
  default_shopping_list_id?: string;
  recipe_tap_action?: PressAction<MealplanCardAction>;
  recipe_hold_action?: PressAction<MealplanCardAction>;
  recipe_double_tap_action?: PressAction<MealplanCardAction>;
}

export interface MealieRecipeCardConfig extends BaseMealieCardConfig, DisplayOptions {
  type: 'custom:mealie-recipe-card';
  result_limit?: number;
  page_size?: number;
  show_search?: boolean;
  show_favorites_only?: boolean;
  show_favorite?: boolean;
  show_import_button?: boolean;
  show_category_filters?: boolean;
  show_tag_filters?: boolean;
  show_surprise_button?: boolean;
  sort_by?: RecipeSortOrder;
  default_shopping_list_id?: string;
  recipe_tap_action?: PressAction<RecipeCardAction>;
  recipe_hold_action?: PressAction<RecipeCardAction>;
  recipe_double_tap_action?: PressAction<RecipeCardAction>;
}

export interface MealieShoppingListCardConfig extends BaseMealieCardConfig {
  type: 'custom:mealie-shopping-list-card';
  entity?: string;
  title?: string;
  show_completed?: boolean;
  show_add_item?: boolean;
}

export type TodoItemStatus = 'needs_action' | 'completed';

export interface TodoItem {
  uid: string;
  summary: string;
  status: TodoItemStatus;
  description?: string | null;
}

export interface TimeRow {
  icon: string;
  label: string;
  value: string;
}

export interface RecipeTag {
  tag_id: string;
  name: string;
  slug: string;
}

export interface RecipeCategory {
  category_id: string;
  name: string;
  slug: string;
}

export interface RecipeRating {
  recipe_id: string;
  is_favorite: boolean;
  rating?: number | null;
}

export interface HassEntityRegistryEntry {
  platform?: string;
  translation_key?: string;
  config_entry_id?: string | null;
  device_id?: string | null;
}

export interface HassDeviceRegistryEntry {
  config_entries?: string[];
}

export interface RecipeFood {
  food_id: string;
  name: string;
  description: string;
  plural_name?: string | null;
  aliases?: string[];
}

export interface RecipeUnit {
  unit_id?: string;
  name: string;
  plural_name?: string | null;
  abbreviation?: string | null;
  plural_abbreviation?: string | null;
  use_abbreviation?: boolean;
  fraction?: boolean;
}

export interface RecipeIngredient {
  note?: string;
  title?: string | null;
  display?: string | null;
  quantity?: number | null;
  unit?: RecipeUnit | string | null;
  food?: RecipeFood | null;
  reference_id?: string;
  original_text?: string | null;
  is_food?: boolean | null;
  referenced_recipe?: { name?: string; ingredients?: RecipeIngredient[] } | null;
}

export interface RecipeInstruction {
  text?: string;
  title?: string | null;
  instruction_id?: string;
  ingredient_references?: string[];
  duration_seconds?: number | null;
  recipe_notes?: RecipeNote[] | null;
}

export interface RecipeNote {
  title?: string | null;
  text?: string | null;
  reference_id?: string | null;
}

export interface RecipeNutrition {
  calories?: string | null;
  fat_content?: string | null;
  saturated_fat_content?: string | null;
  unsaturated_fat_content?: string | null;
  trans_fat_content?: string | null;
  carbohydrate_content?: string | null;
  sugar_content?: string | null;
  fiber_content?: string | null;
  protein_content?: string | null;
  sodium_content?: string | null;
  cholesterol_content?: string | null;
}

interface BaseRecipeData {
  recipe_id?: string;
  name: string;
  slug: string;
  description?: string;
  rating?: number | null;
  recipe_servings?: number | null;
  recipe_yield_quantity?: number | null;
  recipe_yield?: string | null;
  original_url?: string | null;
  image?: string | null;
  total_time?: string | null;
  prep_time?: string | null;
  perform_time?: string | null;
  total_time_seconds?: number | null;
  prep_time_seconds?: number | null;
  perform_time_seconds?: number | null;
  tags?: RecipeTag[];
  categories?: RecipeCategory[];
}

export interface MealiePlanRecipe {
  mealplan_id: number;
  entry_type: EntryType;
  mealplan_date: string;
  title: string | null;
  description: string | null;
  recipe: BaseRecipeData | null;
}

export interface MealieRecipe extends BaseRecipeData {
  ingredients?: RecipeIngredient[];
  instructions?: RecipeInstruction[];
  notes?: RecipeNote[] | null;
  nutrition?: RecipeNutrition | null;
}

export type RecipeLike = Partial<Omit<BaseRecipeData, 'description'>> & {
  title?: string | null;
  description?: string | null;
  ingredients?: RecipeIngredient[];
};

export interface DropdownSelectEvent extends Event {
  detail: { item: { value: string } };
}
