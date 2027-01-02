// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest';
import { MealieMealplanCardEditor } from '../../src/components/mealplan-card-editor.js';
import type { MealieRecipeLayoutEditor } from '../../src/components/recipe-layout-editor.js';
import type { MealieMealplanCardConfig } from '../../src/types.js';
import { createFakeHass } from '../helpers/hass.js';

async function mountEditor(config: Partial<MealieMealplanCardConfig>): Promise<MealieMealplanCardEditor> {
  const editor = new MealieMealplanCardEditor();
  editor.hass = createFakeHass({ language: 'fr' }).hass;
  editor.setConfig({ type: 'custom:mealie-mealplan-card', config_entry_id: 'entry', ...config } as MealieMealplanCardConfig);
  document.body.append(editor);
  await editor.updateComplete;
  return editor;
}

afterEach(() => {
  document.body.replaceChildren();
});

describe('days shown', () => {
  it.each(['abc', '0-', '-1', '1000', '0-6-9'])('reports %s as invalid', async (day_offset) => {
    const editor = await mountEditor({ day_offset });
    expect(editor.shadowRoot?.querySelector('ha-alert[alert-type="error"]')?.textContent).toContain(day_offset);
  });

  it.each([undefined, '', 0, 3, '3', '0-6', ' 1 - 7 '])('accepts %s', async (day_offset) => {
    const editor = await mountEditor({ day_offset });
    expect(editor.shadowRoot?.querySelector('ha-alert')).toBeNull();
  });
});

describe('support link', () => {
  it('has a translated label and loads nothing from another site', async () => {
    const editor = await mountEditor({});
    const link = editor.shadowRoot?.querySelector<HTMLAnchorElement>('.editor-support');
    expect(link?.textContent?.trim()).toBe('Soutenir le projet');
    expect(link?.rel).toContain('noopener');
    expect(editor.shadowRoot?.querySelector('img')).toBeNull();
  });
});

describe('recipe content and layout', () => {
  async function openLayout(config: Partial<MealieMealplanCardConfig>) {
    const editor = await mountEditor(config);
    const layout = editor.shadowRoot?.querySelector<MealieRecipeLayoutEditor>('mealie-recipe-layout-editor');
    await layout?.updateComplete;
    const changed = vi.fn<(config: MealieMealplanCardConfig) => void>();
    editor.addEventListener('config-changed', (event) => changed((event as CustomEvent<{ config: MealieMealplanCardConfig }>).detail.config));
    const settle = async () => {
      await editor.updateComplete;
      await layout?.updateComplete;
    };
    return { layout, settle, lastConfig: () => changed.mock.lastCall?.[0] };
  }

  function row(layout: MealieRecipeLayoutEditor | null | undefined, element: string): HTMLElement | null | undefined {
    return layout?.shadowRoot?.querySelector<HTMLElement>(`[data-element="${element}"]`);
  }

  function moveButtons(layout: MealieRecipeLayoutEditor | null | undefined, element: string): HTMLButtonElement[] {
    return [...(row(layout, element)?.querySelectorAll<HTMLButtonElement>('.layout-move') ?? [])];
  }

  it('shows the effective value and only saves what is changed', async () => {
    const { layout, lastConfig } = await openLayout({ show_description: true });
    const toggle = (element: string) => row(layout, element)?.querySelector<HTMLInputElement>('ha-switch');
    expect(toggle('description')?.checked).toBe(true);
    expect(toggle('ingredients')?.checked).toBe(true);
    const tags = toggle('tags');
    expect(tags?.checked).toBe(false);

    if (tags) tags.checked = true;
    tags?.dispatchEvent(new Event('change'));
    expect(lastConfig()?.recipe_details).toEqual({ show_tags: true });
    expect(lastConfig()?.recipe_layout).toBeUndefined();
  });

  it('moves an element through the zones and keeps the focus on its button', async () => {
    const { layout, settle, lastConfig } = await openLayout({});
    moveButtons(layout, 'nutrition')[0].click();
    await settle();
    expect(lastConfig()?.recipe_layout?.bottom).toEqual(['nutrition', 'notes']);
    moveButtons(layout, 'nutrition')[0].click();
    await settle();
    expect(lastConfig()?.recipe_layout).toMatchObject({ right: ['instructions', 'nutrition'], bottom: ['notes'] });
    expect(layout?.shadowRoot?.activeElement).toBe(moveButtons(layout, 'nutrition')[0]);
    expect(moveButtons(layout, 'rating')[0].disabled).toBe(true);
    expect(moveButtons(layout, 'notes')[1].disabled).toBe(true);
  });

  it('restores the default layout', async () => {
    const { layout, lastConfig } = await openLayout({ show_tags: true, recipe_details: { show_notes: false }, recipe_layout: { image_size: 'large' } });
    layout?.shadowRoot?.querySelector<HTMLElement>('ha-button')?.click();
    expect(lastConfig()).toMatchObject({ show_tags: true });
    expect(Object.keys(lastConfig() ?? {})).not.toEqual(expect.arrayContaining(['recipe_details']));
    expect(Object.keys(lastConfig() ?? {})).not.toEqual(expect.arrayContaining(['recipe_layout']));
  });

  it('is only offered when recipes open inside the card, without the favorites the meal plan does not know', async () => {
    expect((await openLayout({ recipe_view: 'browser' })).layout).toBeNull();
    expect(row((await openLayout({})).layout, 'favorite')).toBeNull();
  });
});
