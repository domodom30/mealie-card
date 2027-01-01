import type { FakeHass, ServiceCall } from './hass.js';
import { createFakeHass } from './hass.js';

export const LIST_ENTITY = 'todo.groceries';

export interface StoredItem {
  food: string;
  quantity: number;
}

interface FakeShoppingOptions {
  services: string[];
  recipes?: Record<string, unknown>;
  failOnAdd?: number;
}

export interface FakeShopping extends FakeHass {
  items: StoredItem[];
}

const ADDING_SERVICES = ['add_item', 'add_ingredient', 'add_recipe_to_shopping_list'];

export function createFakeShopping(items: StoredItem[], { services, recipes = {}, failOnAdd }: FakeShoppingOptions): FakeShopping {
  let additions = 0;

  const merge = (food: string, quantity: number): void => {
    const existing = items.find((item) => item.food === food);
    if (existing) existing.quantity += quantity;
    else items.push({ food, quantity });
  };

  const onCall = ({ service, data }: ServiceCall): unknown => {
    if (service === 'get_recipe') return { recipe: recipes[data.recipe_id as string] };
    if (!ADDING_SERVICES.includes(service)) return {};
    additions += 1;
    if (additions === failOnAdd) throw new Error('timeout');
    if (service === 'add_item') merge(data.item as string, 0);
    if (service === 'add_ingredient') merge((data.food_id ?? data.note) as string, data.quantity as number);
    if (service === 'add_recipe_to_shopping_list') merge(`recipe:${data.recipe_id as string}`, data.recipe_increment_quantity as number);
    return {};
  };

  const fake = createFakeHass({
    services: { todo: { add_item: {} }, mealie: Object.fromEntries(services.map((service) => [service, {}])) },
    onCall,
    onWS: () => [{ platform: 'mealie', config_entry_id: 'entry', entity_id: LIST_ENTITY, unique_id: 'entry_list1' }],
  });
  return { ...fake, items };
}
