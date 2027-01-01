// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { MealieRecipeCard } from '../../src/components/recipes-card.js';
import type { MealieRecipeCardConfig } from '../../src/types.js';
import type { CookTimerStore } from '../../src/utils/cook-timers.js';
import { createFakeHass } from '../helpers/hass.js';
import type { FakeHass } from '../helpers/hass.js';

customElements.define('mealie-recipe-card', MealieRecipeCard);

const closeAudio = vi.fn(() => Promise.resolve());
const resumeAudio = vi.fn(() => new Promise<void>(() => undefined));

class FakeAudioContext {
  close = closeAudio;
  resume = resumeAudio;
}

const CONFIG: Partial<MealieRecipeCardConfig> = {
  type: 'custom:mealie-recipe-card',
  config_entry_id: 'entry',
  timer_done_action: { action: 'perform-action', perform_action: 'tts.speak', data: { message: '{label}' } },
};

let fake: FakeHass;
let homeAssistant: HTMLElement;
let notified: ReturnType<typeof vi.fn<() => void>>;
let configSuffix = 0;

function storeOf(card: MealieRecipeCard): CookTimerStore {
  return (card as unknown as { timerStore: CookTimerStore }).timerStore;
}

async function mountCard(title = `card-${configSuffix}`): Promise<MealieRecipeCard> {
  const card = document.createElement('mealie-recipe-card') as MealieRecipeCard;
  card.hass = fake.hass;
  card.setConfig({ ...CONFIG, title } as MealieRecipeCardConfig);
  homeAssistant.append(card);
  await card.updateComplete;
  return card;
}

function spoken(): number {
  return fake.calls.filter((call) => call.domain === 'tts').length;
}

beforeEach(() => {
  configSuffix += 1;
  vi.useFakeTimers();
  vi.stubGlobal('AudioContext', FakeAudioContext);
  window.AudioContext = FakeAudioContext as unknown as typeof AudioContext;
  closeAudio.mockClear();
  resumeAudio.mockClear();
  fake = createFakeHass({ onCall: () => ({ recipes: { items: [] } }) });
  homeAssistant = document.createElement('home-assistant');
  notified = vi.fn<() => void>();
  homeAssistant.addEventListener('hass-notification', notified);
  document.body.append(homeAssistant);
});

afterEach(() => {
  document.body.replaceChildren();
  vi.useRealTimers();
});

describe('cooking timers', () => {
  it('ring on time while another view is displayed', async () => {
    const card = await mountCard();
    storeOf(card).start(60, '1 min');
    card.remove();
    await vi.advanceTimersByTimeAsync(61_000);
    expect(resumeAudio).toHaveBeenCalledTimes(1);
    expect(notified).toHaveBeenCalledTimes(1);
    expect(spoken()).toBe(1);

    homeAssistant.append(card);
    await vi.advanceTimersByTimeAsync(5_000);
    expect(spoken()).toBe(1);
  });

  it('are found again when the dashboard creates the card again', async () => {
    const first = await mountCard();
    storeOf(first).start(60, '1 min');
    first.remove();
    await vi.advanceTimersByTimeAsync(20_000);

    const second = await mountCard();
    expect(storeOf(second).timers).toMatchObject([{ label: '1 min', remaining: 40 }]);
    await vi.advanceTimersByTimeAsync(41_000);
    expect(spoken()).toBe(1);
  });

  it('stay in the card that started them', async () => {
    const card = await mountCard();
    const other = await mountCard('other');
    storeOf(card).start(60, '1 min');
    await vi.advanceTimersByTimeAsync(1_000);
    expect(storeOf(other).timers).toHaveLength(0);
  });

  it('are kept when the configuration of the card changes', async () => {
    const card = await mountCard();
    storeOf(card).start(60, '1 min');
    card.setConfig({ ...CONFIG, title: 'renamed' } as MealieRecipeCardConfig);
    await card.updateComplete;
    card.remove();
    expect(storeOf(await mountCard('renamed')).timers).toHaveLength(1);
  });

  it('release the sound output and are forgotten once dismissed', async () => {
    const card = await mountCard();
    const store = storeOf(card);
    store.start(60, '1 min');
    store.start(120, '2 min');
    store.dismiss(store.timers[0].id);
    expect(closeAudio).not.toHaveBeenCalled();
    store.dismiss(store.timers[0].id);
    expect(closeAudio).toHaveBeenCalledTimes(1);
    expect(vi.getTimerCount()).toBe(0);
    expect(storeOf(await mountCard()).timers).toHaveLength(0);
  });
});
