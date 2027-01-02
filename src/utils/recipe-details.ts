import type { DisplayOptions, RecipeDetailOptions } from '../types';

type CardOptions = Partial<DisplayOptions> & { show_favorite?: boolean; recipe_details?: Partial<RecipeDetailOptions> };

export function resolveRecipeDetails(config: CardOptions): RecipeDetailOptions {
  return {
    show_image: !!config.show_image,
    show_rating: !!config.show_rating,
    show_description: !!config.show_description,
    show_categories: !!config.show_categories,
    show_tags: !!config.show_tags,
    show_favorite: !!config.show_favorite,
    show_source: true,
    show_servings: true,
    show_times: true,
    show_ingredients: true,
    show_instructions: true,
    show_notes: true,
    show_nutrition: true,
    ...config.recipe_details,
  };
}
