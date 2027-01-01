// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest';
import { MealieRecipeCard } from '../../src/components/recipes-card.js';
import type { HassEntityState, MealieRecipeCardConfig } from '../../src/types.js';
import { emitMealieEvent, FAVORITE_SAVED, FAVORITE_TOGGLED } from '../../src/utils/events.js';
import { createFakeHass } from '../helpers/hass.js';
import type { FakeHass } from '../helpers/hass.js';

const FAVORITE_SERVICES = { get_recipe_favorites: {}, add_recipe_favorite: {}, remove_recipe_favorite: {} };

customElements.define('mealie-recipe-card', MealieRecipeCard);

function recipe(index: number) {
  return { recipe_id: `id${index}`, slug: `recipe-${index}`, name: `Recipe ${index}`, image: 'hash', tags: [], categories: [] };
}

function recipesResponse(...indexes: number[]) {
  return { recipes: { items: indexes.map(recipe) } };
}

async function mountCard({ hass }: FakeHass, config: Partial<MealieRecipeCardConfig> = {}): Promise<MealieRecipeCard> {
  const card = document.createElement('mealie-recipe-card') as MealieRecipeCard;
  card.hass = hass;
  card.setConfig({ type: 'custom:mealie-recipe-card', config_entry_id: 'entry', url: 'https://mealie.test', ...config } as MealieRecipeCardConfig);
  document.body.append(card);
  await vi.waitFor(() => expect(query(card, '.recipe-card, ha-alert')).not.toBeNull());
  return card;
}

function query(card: MealieRecipeCard, selector: string): HTMLElement | null {
  return card.shadowRoot?.querySelector<HTMLElement>(selector) ?? null;
}

function recipeNames(card: MealieRecipeCard): (string | null)[] {
  return [...(card.shadowRoot?.querySelectorAll('.recipe-name') ?? [])].map((name) => name.textContent);
}

function callCount({ calls }: FakeHass, service: string): number {
  return calls.filter((call) => call.service === service).length;
}

function returnToTab(): void {
  document.dispatchEvent(new Event('visibilitychange'));
}

afterEach(() => {
  document.body.replaceChildren();
});

describe('recipe images', () => {
  it('shows the image of the next page after a failed image', async () => {
    const card = await mountCard(createFakeHass({ onCall: () => recipesResponse(1, 2) }), { show_image: true, page_size: 1 });
    query(card, '.recipe-card-image img')?.dispatchEvent(new Event('error'));
    expect(query(card, '.image-error')).not.toBeNull();

    card.shadowRoot?.querySelectorAll<HTMLElement>('.recipe-pagination ha-icon-button')[1].click();
    await card.updateComplete;

    expect(query(card, 'img')?.getAttribute('src')).toContain('/id2/');
    expect(query(card, '.image-error')).toBeNull();
  });
});

describe('loading errors', () => {
  function failingOnce(): FakeHass {
    let failed = false;
    return createFakeHass({
      onCall: () => {
        if (failed) return recipesResponse(1);
        failed = true;
        throw new Error('timeout');
      },
    });
  }

  it('loads again when the tab becomes visible', async () => {
    const card = await mountCard(failingOnce());
    expect(query(card, 'ha-alert[alert-type="error"]')).not.toBeNull();
    returnToTab();
    await vi.waitFor(() => expect(recipeNames(card)).toEqual(['Recipe 1']));
    expect(query(card, 'ha-alert')).toBeNull();
  });

  it('loads again with the retry button', async () => {
    const card = await mountCard(failingOnce());
    query(card, 'ha-alert ha-button')?.click();
    await vi.waitFor(() => expect(recipeNames(card)).toEqual(['Recipe 1']));
  });

  it('does not loop while the error persists', async () => {
    const fake = createFakeHass({
      onCall: () => {
        throw new Error('timeout');
      },
    });
    const card = await mountCard(fake);
    returnToTab();
    await vi.waitFor(() => expect(callCount(fake, 'get_recipes')).toBe(2));
    await new Promise((resolve) => setTimeout(resolve, 50));
    expect(callCount(fake, 'get_recipes')).toBe(2);
    expect(query(card, 'ha-alert[alert-type="error"]')).not.toBeNull();
  });
});

describe('automatic refresh', () => {
  function sensorState(entityId: string, value: string): Record<string, HassEntityState> {
    return { [entityId]: { entity_id: entityId, state: value, attributes: {}, last_changed: value, last_updated: value } };
  }

  it.each([
    ['sensor.mealie_recettes', 'recipes', 2],
    ['sensor.mealie_recipes', undefined, 2],
    ['sensor.mealie_ustensiles', 'tools', 1],
  ])('with %s and the translation key %s, loads %i time(s)', async (entityId, translationKey, loads) => {
    const fake = createFakeHass({
      entities: { [entityId]: { platform: 'mealie', translation_key: translationKey } },
      states: sensorState(entityId, '1'),
      onCall: () => recipesResponse(1),
    });
    const card = await mountCard(fake);
    card.hass = { ...fake.hass, states: sensorState(entityId, '1') };
    await card.updateComplete;
    card.hass = { ...fake.hass, states: sensorState(entityId, '2') };
    await new Promise((resolve) => setTimeout(resolve, 50));
    expect(callCount(fake, 'get_recipes')).toBe(loads);
  });
});

describe('favorites only', () => {
  it('adds a recipe marked as favorite from another card', async () => {
    const favorites = ['id1'];
    const fake = createFakeHass({
      services: { mealie: FAVORITE_SERVICES },
      onCall: ({ service }) => (service === 'get_recipe_favorites' ? { favorites: favorites.map((recipe_id) => ({ recipe_id })) } : recipesResponse(1, 2)),
    });
    const card = await mountCard(fake, { show_favorites_only: true });
    expect(recipeNames(card)).toEqual(['Recipe 1']);

    emitMealieEvent(FAVORITE_TOGGLED, { slug: 'recipe-2', favorite: true });
    favorites.push('id2');
    emitMealieEvent(FAVORITE_SAVED, { slug: 'recipe-2', favorite: true });
    await vi.waitFor(() => expect(recipeNames(card)).toEqual(['Recipe 1', 'Recipe 2']));
  });

  it('does not reload for a recipe it already knows', async () => {
    const fake = createFakeHass({
      services: { mealie: FAVORITE_SERVICES },
      onCall: ({ service }) => (service === 'get_recipe_favorites' ? { favorites: [{ recipe_id: 'id1' }] } : recipesResponse(1)),
    });
    await mountCard(fake, { show_favorites_only: true });
    emitMealieEvent(FAVORITE_SAVED, { slug: 'recipe-1', favorite: true });
    expect(callCount(fake, 'get_recipes')).toBe(1);
  });

  it('says so when the integration does not provide favorites', async () => {
    const card = await mountCard(createFakeHass({ onCall: () => recipesResponse(1, 2) }), { show_favorites_only: true });
    expect(query(card, 'ha-alert[alert-type="info"]')?.textContent ?? '').toContain('favorites');
    expect(recipeNames(card)).toHaveLength(2);
  });
});

describe('large collections', () => {
  it('limits the card size reported to the dashboard', async () => {
    const indexes = Array.from({ length: 60 }, (_, index) => index);
    const card = await mountCard(createFakeHass({ onCall: () => recipesResponse(...indexes) }));
    expect(recipeNames(card)).toHaveLength(60);
    expect(card.getCardSize()).toBe(50);
  });

  it('paginates the cards added from the picker, not the existing ones', async () => {
    const response = { onCall: () => recipesResponse(...Array.from({ length: 30 }, (_, index) => index)) };
    expect(recipeNames(await mountCard(createFakeHass(response), { ...MealieRecipeCard.getStubConfig(), config_entry_id: 'entry' }))).toHaveLength(24);
    expect(recipeNames(await mountCard(createFakeHass(response)))).toHaveLength(30);
  });
});
