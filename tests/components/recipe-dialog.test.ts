// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest';
import { MealieRecipeDialog } from '../../src/components/recipe-dialog.js';
import { MealieCookMode } from '../../src/components/cook-mode.js';
import type { MealieRecipe, MealieRecipeCardConfig } from '../../src/types.js';
import { createFakeHass } from '../helpers/hass.js';

const RECIPE: MealieRecipe = {
  recipe_id: 'id',
  slug: 'bread',
  name: 'Bread',
  description: 'Crusty bread',
  recipe_servings: 4,
  prep_time_seconds: 900,
  tags: [{ tag_id: 't', name: 'Easy', slug: 'easy' }],
  categories: [{ category_id: 'c', name: 'Bakery', slug: 'bakery' }],
  ingredients: [{ note: 'flour', quantity: 0 }],
  instructions: [{ text: 'Knead', recipe_notes: [{ title: 'Dough', text: 'Keep it <b>cold</b>', reference_id: 'n1' }] }, { text: 'Bake' }],
  nutrition: { calories: '252', fat_content: null },
  notes: [
    { title: 'Dough', text: 'Keep it <b>cold</b>', reference_id: 'n1' },
    { title: 'Storage', text: 'Three days' },
    { title: '', text: ' ' },
  ],
};

async function openDialog(config: Partial<MealieRecipeCardConfig> = {}, recipe: MealieRecipe = RECIPE): Promise<MealieRecipeDialog> {
  const dialog = new MealieRecipeDialog();
  dialog.hass = createFakeHass({ services: { mealie: { get_recipe: {} } }, onCall: () => ({ recipe }), onWS: () => [] }).hass;
  dialog.configEntryId = 'entry';
  dialog.config = config;
  dialog.recipe = { slug: 'bread', name: 'Bread' };
  dialog.open = true;
  document.body.append(dialog);
  await vi.waitFor(() => expect(find(dialog, '.recipe-detail')).not.toBeNull());
  return dialog;
}

function find(element: HTMLElement, selector: string): HTMLElement | null {
  return element.shadowRoot?.querySelector<HTMLElement>(selector) ?? null;
}

function textOf(element: HTMLElement, selector: string): string {
  return find(element, selector)?.textContent?.replace(/\s+/g, ' ').trim() ?? '';
}

afterEach(() => {
  document.body.replaceChildren();
});

describe('nutrition and notes', () => {
  it('shows the values and notes of the recipe', async () => {
    const dialog = await openDialog();
    expect(textOf(dialog, '.recipe-nutrition')).toBe('Calories 252 kcal');
    expect(textOf(dialog, '.recipe-notes')).toBe('Storage Three days');
  });

  it('shows a note attached to a step next to this step only, as plain text', async () => {
    const dialog = await openDialog();
    expect(textOf(dialog, '.recipe-step .recipe-note')).toBe('Dough Keep it <b>cold</b>');
    expect(dialog.shadowRoot?.querySelectorAll('.recipe-note')).toHaveLength(2);
  });

  it('shows no empty section when the integration does not provide them', async () => {
    const { nutrition: _nutrition, notes: _notes, ...recipe } = RECIPE;
    const dialog = await openDialog({}, { ...recipe, instructions: [{ text: 'Knead' }] });
    expect(find(dialog, '.recipe-nutrition')).toBeNull();
    expect(find(dialog, '.recipe-note')).toBeNull();
  });

  it('shows the notes of the current step while cooking', async () => {
    const cookMode = new MealieCookMode();
    cookMode.hass = createFakeHass().hass;
    cookMode.recipe = RECIPE;
    document.body.append(cookMode);
    await cookMode.updateComplete;
    expect(textOf(cookMode, '.recipe-note')).toContain('Keep it <b>cold</b>');
  });
});

function zoneClasses(dialog: MealieRecipeDialog, zone: string): string[] {
  return [...(find(dialog, `.zone-${zone}`)?.querySelectorAll('mealie-star-rating, .recipe-description, .recipe-tag, .recipe-time-chips, .recipe-section') ?? [])].map(
    (element) => element.className || element.localName
  );
}

describe('default layout', () => {
  it('shows the rating below the image and only the description next to them', async () => {
    const dialog = await openDialog({ url: 'https://mealie.test', show_image: true, show_rating: true, show_description: true, show_tags: true });
    expect(find(dialog, '.recipe-hero-media > .detail-image')).not.toBeNull();
    expect(zoneClasses(dialog, 'below_image')).toEqual(['mealie-star-rating']);
    expect(zoneClasses(dialog, 'beside_image')).toEqual(['recipe-description']);
    expect(zoneClasses(dialog, 'top')).toEqual(['recipe-tag tag', 'recipe-time-chips']);
  });

  it('adds no empty block when there is nothing to show', async () => {
    const dialog = await openDialog();
    expect(find(dialog, '.recipe-hero')).toBeNull();
  });
});

describe('recipe_layout', () => {
  it('places the elements in the chosen zones and order', async () => {
    const dialog = await openDialog({ show_description: true, recipe_layout: { left: ['instructions'], right: ['nutrition', 'ingredients'], bottom: ['times', 'notes'] } });
    expect(zoneClasses(dialog, 'left')).toEqual(['recipe-section recipe-instructions-section']);
    expect(zoneClasses(dialog, 'right')).toEqual(['recipe-section recipe-nutrition-section', 'recipe-section recipe-ingredients-section']);
    expect(zoneClasses(dialog, 'bottom')).toEqual(['recipe-time-chips', 'recipe-section recipe-notes-section']);
    expect(find(dialog, '.zone-top')).toBeNull();
  });

  it('uses the full width when a single column has content', async () => {
    const dialog = await openDialog({ recipe_layout: { left: ['ingredients', 'instructions'] } });
    expect(find(dialog, '.two-columns')).toBeNull();
    expect(zoneClasses(dialog, 'left')).toHaveLength(2);
  });

  it('folds the chosen sections and opens them on demand', async () => {
    const dialog = await openDialog({ recipe_layout: { collapsed: ['ingredients'] } });
    const toggle = find(dialog, '.recipe-ingredients-section .recipe-section-toggle');
    expect(toggle?.getAttribute('aria-expanded')).toBe('false');
    expect(find(dialog, '.recipe-ingredients-section .recipe-section-content')).toBeNull();
    expect(find(dialog, '.recipe-instructions-section .recipe-section-toggle')).toBeNull();

    toggle?.click();
    await dialog.updateComplete;
    expect(find(dialog, '.recipe-section-toggle')?.getAttribute('aria-expanded')).toBe('true');
    expect(find(dialog, '.recipe-ingredients-section .recipe-section-content')).not.toBeNull();
  });

  it('applies the image position, its size and the content width', async () => {
    const dialog = await openDialog({ url: 'https://mealie.test', show_image: true, recipe_layout: { image_position: 'right', image_size: 'large', max_width: 900 } });
    expect(find(dialog, '.recipe-hero')?.classList.contains('image-right')).toBe(true);
    const style = find(dialog, '.recipe-detail')?.style;
    expect(style?.getPropertyValue('--mealie-dialog-content-max-width')).toBe('900px');
    expect(style?.getPropertyValue('--recipe-media-max-width')).toBe('60%');
  });
});

describe('recipe_details', () => {
  it('follows the card options by default', async () => {
    const dialog = await openDialog({ show_description: true });
    expect(textOf(dialog, '.recipe-description')).toBe('Crusty bread');
    expect(find(dialog, '.recipe-tags')).toBeNull();
    for (const selector of ['.recipe-time-chips', '.recipe-ingredients-section', '.recipe-instructions-section']) expect(find(dialog, selector), selector).not.toBeNull();
  });

  it('shows details that the card hides', async () => {
    const dialog = await openDialog({ show_description: false, recipe_details: { show_description: true, show_tags: true, show_categories: true } });
    expect(textOf(dialog, '.recipe-description')).toBe('Crusty bread');
    expect(textOf(dialog, '.zone-top .recipe-inline')).toBe('Bakery Easy');
  });

  it('hides the details that are turned off', async () => {
    const dialog = await openDialog({
      show_description: true,
      recipe_details: { show_description: false, show_times: false, show_servings: false, show_ingredients: false, show_nutrition: false, show_notes: false },
    });
    for (const selector of ['.recipe-description', '.recipe-time-chips', '.recipe-ingredients-section', '.dialog-servings-control', '.recipe-nutrition', '.recipe-note', '.two-columns'])
      expect(find(dialog, selector), selector).toBeNull();
    expect(find(dialog, '.recipe-instructions-section')).not.toBeNull();
  });

  it('shows the yield of a recipe without a number of servings', async () => {
    const dialog = await openDialog({}, { ...RECIPE, recipe_servings: 0, recipe_yield_quantity: 12, recipe_yield: 'cookies' });
    expect(textOf(dialog, '.recipe-ingredients-section .recipe-yield')).toContain('12 cookies');
  });
});
