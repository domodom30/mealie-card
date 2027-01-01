// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest';
import { MealieStarRating } from '../../src/components/star-rating.js';

async function mountRating(props: Partial<MealieStarRating>): Promise<MealieStarRating> {
  const element = Object.assign(new MealieStarRating(), props);
  document.body.append(element);
  await element.updateComplete;
  return element;
}

function stars(element: MealieStarRating): HTMLElement[] {
  return [...(element.shadowRoot?.querySelectorAll<HTMLElement>('[role="radio"]') ?? [])];
}

function press(target: HTMLElement, key: string): KeyboardEvent {
  const event = new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true, composed: true });
  target.dispatchEvent(event);
  return event;
}

function onRate(element: MealieStarRating) {
  const rated = vi.fn<(rating: number) => void>();
  element.addEventListener('rate-selected', (event) => rated((event as CustomEvent<{ rating: number }>).detail.rating));
  return rated;
}

afterEach(() => {
  document.body.replaceChildren();
});

describe('interactive rating', () => {
  it('is exposed as a labelled group of five options', async () => {
    const element = await mountRating({ interactive: true, rating: 3, language: 'fr' });
    expect(element.shadowRoot?.querySelector('[role="radiogroup"]')?.getAttribute('aria-label')).toBe('Note');
    expect(stars(element).map((star) => star.getAttribute('aria-label'))).toEqual(['1 sur 5', '2 sur 5', '3 sur 5', '4 sur 5', '5 sur 5']);
    expect(stars(element).map((star) => star.getAttribute('aria-checked'))).toEqual(['false', 'false', 'true', 'false', 'false']);
  });

  it.each([
    [0, 0],
    [3, 2],
    [3.5, 2],
  ])('has a single tab stop when the rating is %s', async (rating, expectedStop) => {
    const element = await mountRating({ interactive: true, rating });
    expect(stars(element).map((star) => star.tabIndex)).toEqual([0, 1, 2, 3, 4].map((index) => (index === expectedStop ? 0 : -1)));
  });

  it('moves between the stars with the keyboard without saving', async () => {
    const element = await mountRating({ interactive: true, rating: 4 });
    const rated = onRate(element);
    const options = stars(element);
    options[3].focus();

    for (const [key, expected] of [['ArrowRight', 4], ['ArrowRight', 0], ['ArrowLeft', 4], ['Home', 0], ['End', 4], ['ArrowDown', 0], ['ArrowUp', 4]] as const) {
      expect(press(element.shadowRoot?.activeElement as HTMLElement, key).defaultPrevented).toBe(true);
      await element.updateComplete;
      expect(element.shadowRoot?.activeElement, key).toBe(options[expected]);
      expect(options[expected].tabIndex).toBe(0);
    }
    expect(press(options[4], 'Tab').defaultPrevented).toBe(false);
    expect(rated).not.toHaveBeenCalled();
  });

  it('saves the chosen star, except while a rating is being saved', async () => {
    const element = await mountRating({ interactive: true, rating: 1 });
    const rated = onRate(element);
    stars(element)[3].click();
    expect(rated.mock.calls).toEqual([[4]]);

    element.updating = true;
    await element.updateComplete;
    expect(element.shadowRoot?.querySelector('[role="radiogroup"]')?.getAttribute('aria-busy')).toBe('true');
    stars(element)[4].click();
    expect(rated).toHaveBeenCalledTimes(1);
  });
});

describe('read-only rating', () => {
  it.each([
    [4, 'fr', '4 sur 5'],
    [4.5, 'en', '4.5 out of 5'],
    [0, 'fr', 'Pas encore noté'],
  ])('describes %s in %s', async (rating, language, label) => {
    const element = await mountRating({ rating, language });
    const image = element.shadowRoot?.querySelector('[role="img"]');
    expect(image?.getAttribute('aria-label')).toBe(label);
    expect(stars(element)).toHaveLength(0);
  });
});
