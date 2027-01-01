import { describe, expect, it } from 'vitest';
import { suggestShoppingListCard } from '../src/utils/card-suggestions.js';
import { createFakeHass } from './helpers/hass.js';

const { hass } = createFakeHass({
  entities: {
    'todo.groceries': { platform: 'mealie' },
    'todo.chores': { platform: 'local_todo' },
    'calendar.dinner': { platform: 'mealie' },
  },
});

describe('suggestShoppingListCard', () => {
  it('suggests the shopping list card for a Mealie list', () => {
    expect(suggestShoppingListCard(hass, 'todo.groceries')).toEqual({ config: { type: 'custom:mealie-shopping-list-card', entity: 'todo.groceries' } });
  });

  it.each(['todo.chores', 'calendar.dinner', 'todo.unknown'])('suggests nothing for %s', (entityId) => {
    expect(suggestShoppingListCard(hass, entityId)).toBeNull();
  });
});
