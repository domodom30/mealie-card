import type { HomeAssistant, LovelaceCardConfig } from '../types';
import type { CardSuggestion } from '../utils/card-suggestions';

export interface CustomCardConfig {
  type: string;
  name: string;
  description: string;
  configurable?: boolean;
  preview?: boolean;
  documentationURL?: string;
  getEntitySuggestion?: (hass: HomeAssistant, entityId: string) => CardSuggestion | null;
}

export type LovelaceCardElement = HTMLElement & { hass?: HomeAssistant };

export interface CardHelpers {
  createCardElement(config: LovelaceCardConfig): Promise<LovelaceCardElement>;
}

declare global {
  interface Window {
    customCards: CustomCardConfig[];
    loadCardHelpers?: () => Promise<CardHelpers>;
  }
}

export {};
