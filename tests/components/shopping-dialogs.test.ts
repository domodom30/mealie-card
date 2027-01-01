// @vitest-environment jsdom
import type { LitElement } from 'lit';
import { afterEach, describe, expect, it, vi } from 'vitest';
import '../../src/components/mealplan-shopping-dialog.js';
import '../../src/components/recipe-dialog.js';
import '../../src/components/shopping-list-dialog.js';
import { SHOPPING_LIST_UPDATED } from '../../src/utils/events.js';
import type { FakeShopping } from '../helpers/shopping-list.js';
import { createFakeShopping } from '../helpers/shopping-list.js';

const INGREDIENTS = [
  { title: 'Dough', quantity: 0, note: '200 g flour' },
  { quantity: 2, food: { food_id: 'egg', name: 'egg' } },
  { quantity: 1, unit: { unit_id: 'cup', name: 'cup' }, food: { food_id: 'milk', name: 'milk' }, note: 'warm' },
];
const CAKE = { recipe_id: 'id1', slug: 'cake', name: 'Cake', ingredients: INGREDIENTS };
const SOUP = { recipe_id: 'id2', slug: 'soup', name: 'Soup', ingredients: [{ quantity: 1, food: { food_id: 'leek', name: 'leek' } }] };
const RECIPES = { cake: CAKE, soup: SOUP };

function all(dialog: LitElement, selector: string): HTMLElement[] {
  return [...(dialog.shadowRoot?.querySelectorAll<HTMLElement>(selector) ?? [])];
}

function click(dialog: LitElement, selector: string): void {
  all(dialog, selector)[0].click();
}

async function toggle(dialog: LitElement, index: number): Promise<void> {
  all(dialog, '.ingredient-list ha-checkbox')[index].dispatchEvent(new Event('change'));
  await dialog.updateComplete;
}

function checkedStates(dialog: LitElement): boolean[] {
  return all(dialog, '.ingredient-list ha-checkbox').map((checkbox) => (checkbox as HTMLElement & { checked: boolean }).checked);
}

async function settled(dialog: LitElement): Promise<void> {
  await vi.waitFor(() => expect((dialog as LitElement & { _submitting: boolean })._submitting).toBe(false));
  await dialog.updateComplete;
}

async function open(tag: string, { hass }: FakeShopping, properties: Record<string, unknown>): Promise<LitElement> {
  const dialog = document.createElement(tag) as LitElement;
  Object.assign(dialog, { hass, configEntryId: 'entry', open: true, ...properties });
  document.body.append(dialog);
  await new Promise((resolve) => setTimeout(resolve, 20));
  await dialog.updateComplete;
  return dialog;
}

const ADD = 'ha-button[slot="primaryAction"]';
const BACK = 'ha-button[slot="secondaryAction"]';

afterEach(() => {
  document.body.replaceChildren();
});

describe('recipe to shopping list', () => {
  async function openIngredients(fake: FakeShopping): Promise<LitElement> {
    const dialog = await open('mealie-shopping-list-dialog', fake, { recipe: CAKE });
    click(dialog, ADD);
    await vi.waitFor(() => expect(all(dialog, '.ingredient-item')).not.toHaveLength(0));
    return dialog;
  }

  it('shows the ingredient under its section title', async () => {
    const dialog = await openIngredients(createFakeShopping([], { services: ['add_ingredient'] }));
    expect(all(dialog, '.ingredient-section-title').map((title) => title.textContent)).toEqual(['Dough']);
    expect(all(dialog, '.ingredient-item-text').map((text) => text.textContent)).toEqual(['200 g flour', '2 egg', '1 cup milk (warm)']);
  });

  it.each([[['add_ingredient']], [['add_ingredient', 'add_recipe_to_shopping_list']]])('leaves a deselected ingredient untouched with %s', async (services) => {
    const fake = createFakeShopping([{ food: 'egg', quantity: 5 }], { services });
    const dialog = await openIngredients(fake);
    await toggle(dialog, 1);
    click(dialog, ADD);
    await settled(dialog);
    expect(fake.items).toEqual([
      { food: 'egg', quantity: 5 },
      { food: '200 g flour', quantity: 0 },
      { food: 'milk', quantity: 1 },
    ]);
  });

  it('adds the whole recipe at once when the integration allows it', async () => {
    const fake = createFakeShopping([], { services: ['add_ingredient', 'add_recipe_to_shopping_list'] });
    const dialog = await openIngredients(fake);
    click(dialog, ADD);
    await settled(dialog);
    expect(fake.items).toEqual([{ food: 'recipe:id1', quantity: 1 }]);
  });

  it('adds the ingredients as text without any dedicated action', async () => {
    const fake = createFakeShopping([], { services: [] });
    const dialog = await openIngredients(fake);
    click(dialog, ADD);
    await settled(dialog);
    expect(fake.items.map((item) => item.food)).toEqual(['200 g flour', '2 egg', '1 cup milk (warm)']);
  });

  it('keeps the selection when going back', async () => {
    const dialog = await openIngredients(createFakeShopping([], { services: ['add_ingredient'] }));
    await toggle(dialog, 1);
    click(dialog, BACK);
    await dialog.updateComplete;
    click(dialog, ADD);
    await dialog.updateComplete;
    expect(checkedStates(dialog)).toEqual([true, false, true]);
  });

  it('only adds what is missing after a failure', async () => {
    const fake = createFakeShopping([], { services: ['add_ingredient'], failOnAdd: 2 });
    const refreshed = vi.fn();
    window.addEventListener(SHOPPING_LIST_UPDATED, refreshed);
    const dialog = await openIngredients(fake);
    click(dialog, ADD);
    await settled(dialog);
    expect(checkedStates(dialog)).toEqual([false, true, true]);
    expect(refreshed).toHaveBeenCalledTimes(1);

    click(dialog, ADD);
    await settled(dialog);
    window.removeEventListener(SHOPPING_LIST_UPDATED, refreshed);
    expect(fake.items).toEqual([
      { food: '200 g flour', quantity: 0 },
      { food: 'egg', quantity: 2 },
      { food: 'milk', quantity: 1 },
    ]);
  });
});

describe('meal plan to shopping list', () => {
  const entries = [CAKE, SOUP, CAKE].map((recipe) => ({ recipe: { ...recipe, ingredients: undefined } }));

  it.each([
    [['add_recipe_to_shopping_list'], 2],
    [['add_ingredient'], 2],
    [['add_ingredient'], 4],
  ])('with %s, does not add anything twice when addition %i fails', async (services, failOnAdd) => {
    const fake = createFakeShopping([], { services, recipes: RECIPES, failOnAdd });
    const dialog = await open('mealie-mealplan-shopping-dialog', fake, { entries });
    click(dialog, ADD);
    await settled(dialog);
    click(dialog, ADD);
    await settled(dialog);

    const expected = services.includes('add_recipe_to_shopping_list')
      ? [
          { food: 'recipe:id1', quantity: 2 },
          { food: 'recipe:id2', quantity: 1 },
        ]
      : [
          { food: '200 g flour', quantity: 0 },
          { food: 'egg', quantity: 4 },
          { food: 'milk', quantity: 2 },
          { food: 'leek', quantity: 1 },
        ];
    expect(fake.items).toEqual(expected);
  });
});

describe('ingredients checked in the recipe dialog', () => {
  it('only adds what is missing after a failure', async () => {
    const fake = createFakeShopping([], { services: ['add_ingredient'], recipes: RECIPES, failOnAdd: 2 });
    const dialog = await open('mealie-recipe-dialog', fake, { recipe: { slug: 'cake', name: 'Cake' } });
    await vi.waitFor(() => expect(checkedStates(dialog)).toHaveLength(3));
    await toggle(dialog, 1);
    await toggle(dialog, 2);

    for (let attempt = 0; attempt < 2; attempt += 1) {
      click(dialog, '.ingredient-shopping-bar ha-button');
      await settled(dialog);
    }
    expect(fake.items).toEqual([
      { food: 'egg', quantity: 2 },
      { food: 'milk', quantity: 1 },
    ]);
  });
});
