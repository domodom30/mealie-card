interface HASSDomEvents {
  'hass-notification': { message: string };
  'config-changed': { config: import('../types').LovelaceCardConfig };
  'recipe-options-changed': import('../components/recipe-layout-editor').RecipeDialogOptions;
  'ingredient-toggled': { index: number };
}
