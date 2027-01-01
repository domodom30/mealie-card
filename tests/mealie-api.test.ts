import { describe, expect, it } from 'vitest';
import {
  addToMealplan,
  getMealieRecipes,
  getMealieShoppingLists,
  getMealPlan,
  updateMealplanEntry,
} from '../src/utils/mealie-api.js';
import { isFeatureSupported } from '../src/utils/mealie-capabilities.js';
import { createFakeHass } from './helpers/hass.js';

const LIST_ENTITY = 'todo.groceries';

describe('isFeatureSupported', () => {
  it('follows the actions exposed by the integration', () => {
    const { hass } = createFakeHass({ services: { mealie: { update_mealplan: {} } } });
    expect(isFeatureSupported(hass, 'edit_mealplan')).toBe(true);
    expect(isFeatureSupported(hass, 'favorites')).toBe(false);
    expect(isFeatureSupported(undefined, 'favorites')).toBe(false);
  });

  it('only needs the todo actions to fill a shopping list', () => {
    const { hass } = createFakeHass({ services: { mealie: {}, todo: { add_item: {} } } });
    expect(isFeatureSupported(hass, 'shopping_list')).toBe(true);
    expect(isFeatureSupported(hass, 'add_whole_recipe')).toBe(false);
  });
});

describe('recipes and meal plan', () => {
  it('requests recipes with the limit and the search terms', async () => {
    const { hass, calls } = createFakeHass({ onCall: () => ({ recipes: { items: [{ slug: 'soup' }] } }) });
    expect(await getMealieRecipes(hass, { configEntryId: 'entry', resultLimit: 5, search: 'soup' })).toEqual([{ slug: 'soup' }]);
    expect(calls[0]).toMatchObject({ domain: 'mealie', service: 'get_recipes', data: { config_entry_id: 'entry', result_limit: 5, search_terms: 'soup' } });
  });

  it('uses the loaded integration when no entry is configured', async () => {
    const { hass, calls } = createFakeHass({
      onWS: () => [
        { entry_id: 'broken', state: 'setup_error' },
        { entry_id: 'ok', state: 'loaded' },
      ],
    });
    await getMealieRecipes(hass);
    expect(calls[0].data.config_entry_id).toBe('ok');
  });

  it('sorts the meals of a day by type', async () => {
    const { hass } = createFakeHass({ onCall: () => ({ mealplan: [{ entry_type: 'dinner' }, { entry_type: 'unknown' }, { entry_type: 'breakfast' }] }) });
    const meals = await getMealPlan(hass, { configEntryId: 'entry', startDate: '2027-01-01', endDate: '2027-01-01' });
    expect(meals.map((meal) => meal.entry_type)).toEqual(['breakfast', 'dinner', 'unknown']);
  });

  it('sends either a recipe or a note', async () => {
    const { hass, calls } = createFakeHass();
    const base = { configEntryId: 'entry', date: '2027-01-01', entryType: 'dinner' as const };
    await addToMealplan(hass, { ...base, recipeId: 'id1' });
    await updateMealplanEntry(hass, { ...base, mealplanId: '7', noteTitle: 'Leftovers' });
    expect(calls.map(({ service, data }) => [service, data])).toEqual([
      ['set_mealplan', { config_entry_id: 'entry', date: '2027-01-01', entry_type: 'dinner', recipe_id: 'id1' }],
      ['update_mealplan', { config_entry_id: 'entry', mealplan_id: '7', date: '2027-01-01', entry_type: 'dinner', note_title: 'Leftovers' }],
    ]);
  });

  it('reports a translated error and keeps its cause', async () => {
    const { hass } = createFakeHass({
      onCall: () => {
        throw new Error('timeout');
      },
    });
    await expect(getMealieRecipes(hass, { configEntryId: 'entry' })).rejects.toMatchObject({ translationKey: 'error.error_loading', detail: 'timeout' });
  });
});

describe('getMealieShoppingLists', () => {
  it('reads the todo entities of the integration without get_shopping_lists', async () => {
    const entity = { platform: 'mealie', config_entry_id: 'entry' };
    const { hass } = createFakeHass({
      services: { mealie: { get_shopping_list_items: {} } },
      onWS: () => [
        { ...entity, entity_id: LIST_ENTITY, unique_id: 'entry_list1' },
        { ...entity, entity_id: 'todo.other', unique_id: 'other_list2', config_entry_id: 'other' },
        { ...entity, entity_id: 'sensor.mealie_recipes', unique_id: 'entry_recipes' },
      ],
      onCall: () => ({ [LIST_ENTITY]: { name: 'Groceries' } }),
    });
    expect(await getMealieShoppingLists(hass, 'entry')).toEqual([{ id: 'list1', name: 'Groceries', entity_id: LIST_ENTITY }]);
  });
});
