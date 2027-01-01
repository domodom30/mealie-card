// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { MealieShoppingListCard } from '../../src/components/shopping-list-card.js';
import type { HomeAssistant, TodoItem } from '../../src/types.js';
import { createFakeHass } from '../helpers/hass.js';

customElements.define('mealie-shopping-list-card', MealieShoppingListCard);

const ENTITY = 'todo.groceries';

let items: TodoItem[];
let push: ((update: { items: TodoItem[] }) => void) | undefined;
let subscriptions: number;
let subscribeError: Error | undefined;
let fetches: number;

function item(uid: string, summary: string): TodoItem {
  return { uid, summary, status: 'needs_action' };
}

function createHass(state = '2'): HomeAssistant {
  const { hass } = createFakeHass({
    entities: { [ENTITY]: { platform: 'mealie' } },
    states: { [ENTITY]: { entity_id: ENTITY, state, attributes: {}, last_updated: 'fixed' } as never },
    services: { todo: { get_items: {}, update_item: {} } },
    onCall: ({ service }) => {
      if (service !== 'get_items') return {};
      fetches += 1;
      return { [ENTITY]: { items } };
    },
  });
  hass.connection = {
    subscribeMessage: <T>(callback: (update: T) => void) => {
      subscriptions += 1;
      if (subscribeError) return Promise.reject(subscribeError);
      push = callback as typeof push;
      callback({ items } as T);
      return Promise.resolve(() => {
        push = undefined;
        return Promise.resolve();
      });
    },
  };
  return hass;
}

async function mountCard(hass = createHass()): Promise<MealieShoppingListCard> {
  const card = document.createElement('mealie-shopping-list-card') as MealieShoppingListCard;
  card.hass = hass;
  card.setConfig({ type: 'custom:mealie-shopping-list-card', entity: ENTITY });
  document.body.append(card);
  await vi.waitFor(() => expect(summaries(card)).toHaveLength(items.length));
  return card;
}

function summaries(card: MealieShoppingListCard): (string | undefined)[] {
  return [...(card.shadowRoot?.querySelectorAll('.shopping-item-summary') ?? [])].map((element) => element.textContent?.trim());
}

async function settle(): Promise<void> {
  await new Promise((resolve) => setTimeout(resolve, 10));
}

beforeEach(() => {
  items = [item('1', 'Eggs'), item('2', 'Milk')];
  push = undefined;
  subscriptions = 0;
  subscribeError = undefined;
  fetches = 0;
});

afterEach(() => {
  document.body.replaceChildren();
});

describe('live updates', () => {
  it('shows a renamed item although the entity state is unchanged', async () => {
    const card = await mountCard();
    await settle();
    items = [item('1', 'Large eggs'), item('2', 'Milk')];
    push?.({ items });
    await vi.waitFor(() => expect(summaries(card)).toEqual(['Large eggs', 'Milk']));
  });

  it('does not reload a list that is already up to date', async () => {
    await mountCard();
    await settle();
    push?.({ items: items.map((entry) => ({ ...entry })) });
    await settle();
    expect(subscriptions).toBe(1);
    expect(fetches).toBe(1);
  });

  it('follows the card in and out of the page', async () => {
    const card = await mountCard();
    await settle();
    card.remove();
    await settle();
    expect(push).toBeUndefined();

    document.body.append(card);
    await settle();
    expect(push).toBeDefined();
    expect(subscriptions).toBe(2);
  });

  it('subscribes again once the list is available again', async () => {
    const card = await mountCard();
    await settle();
    card.hass = createHass('unavailable');
    await settle();
    expect(push).toBeUndefined();
    card.hass = createHass('3');
    await settle();
    expect(push).toBeDefined();
  });

  it('still shows the list when live updates are refused', async () => {
    subscribeError = new Error('refused');
    const card = await mountCard();
    await settle();
    expect(summaries(card)).toEqual(['Eggs', 'Milk']);
    expect(subscriptions).toBe(1);
  });
});
