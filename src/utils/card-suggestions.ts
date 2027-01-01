import type { HomeAssistant, LovelaceCardConfig } from '../types';

export interface CardSuggestion {
  config: LovelaceCardConfig;
}

export function suggestShoppingListCard(hass: HomeAssistant, entityId: string): CardSuggestion | null {
  const isMealieList = entityId.startsWith('todo.') && hass.entities?.[entityId]?.platform === 'mealie';
  return isMealieList ? { config: { type: 'custom:mealie-shopping-list-card', entity: entityId } } : null;
}
