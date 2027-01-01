// @vitest-environment jsdom
import { expect, it } from 'vitest';
import { MealieRecipeSearch } from '../../src/components/recipe-search.js';

it('switches to the Home Assistant search field once it is loaded', async () => {
  const element = new MealieRecipeSearch();
  element.value = 'soup';
  document.body.append(element);
  await element.updateComplete;
  expect(element.shadowRoot?.querySelector('ha-input-search')).toBeNull();

  customElements.define('ha-input-search', class extends HTMLElement {});
  await customElements.whenDefined('ha-input-search');
  await element.updateComplete;

  expect(element.shadowRoot?.querySelector('ha-textfield')).toBeNull();
  expect(element.shadowRoot?.querySelector<HTMLElement & { value: string }>('ha-input-search')?.value).toBe('soup');
});
