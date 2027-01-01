import type { HassEntityRegistryEntry, HassEntityState, HassServiceTarget, HomeAssistant } from '../../src/types.js';

export interface ServiceCall {
  domain: string;
  service: string;
  data: Record<string, unknown>;
  target?: HassServiceTarget;
}

interface FakeHassOptions {
  language?: string;
  services?: Record<string, Record<string, unknown>>;
  entities?: Record<string, HassEntityRegistryEntry>;
  states?: Record<string, HassEntityState>;
  onCall?: (call: ServiceCall) => unknown;
  onWS?: (message: Record<string, unknown>) => unknown;
}

export interface FakeHass {
  hass: HomeAssistant;
  calls: ServiceCall[];
}

export function createFakeHass({ language = 'en', services = {}, entities = {}, states = {}, onCall, onWS }: FakeHassOptions = {}): FakeHass {
  const calls: ServiceCall[] = [];
  const hass: HomeAssistant = {
    states,
    entities,
    services,
    locale: { language },
    auth: { data: { hassUrl: 'https://ha.test' } },
    callService: (domain, service, data = {}, target) => {
      const call = { domain, service, data, target };
      calls.push(call);
      return Promise.resolve().then(() => ({ response: onCall?.(call) }));
    },
    callWS: <T>(message: Record<string, unknown>) => Promise.resolve(onWS?.(message) as T),
  };
  return { hass, calls };
}
