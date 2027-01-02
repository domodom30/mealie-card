// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest';
import { MealieMealplanCardEditor } from '../../src/components/mealplan-card-editor.js';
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

describe('recipe details', () => {
  function toggles(editor: MealieMealplanCardEditor): Map<string | undefined, HTMLInputElement> {
    const rows = [...(editor.shadowRoot?.querySelectorAll('.recipe-details-fields .switch-row') ?? [])];
    return new Map(rows.map((row) => [row.querySelector('.switch-label')?.textContent ?? undefined, row.querySelector('ha-switch') as HTMLInputElement]));
  }

  it('shows the effective value and only saves what is changed', async () => {
    const editor = await mountEditor({ show_description: true });
    const changed = vi.fn<(config: MealieMealplanCardConfig) => void>();
    editor.addEventListener('config-changed', (event) => changed((event as CustomEvent<{ config: MealieMealplanCardConfig }>).detail.config));
    const fields = toggles(editor);
    expect(fields.get('Description')?.checked).toBe(true);
    expect(fields.get('Ingrédients')?.checked).toBe(true);
    expect(fields.get('Afficher les tags')?.checked).toBe(false);

    const tags = fields.get('Afficher les tags');
    if (tags) tags.checked = true;
    tags?.dispatchEvent(new Event('change'));
    expect(changed.mock.lastCall?.[0]).toMatchObject({ show_description: true, recipe_details: { show_tags: true } });
    expect(Object.keys(changed.mock.lastCall?.[0].recipe_details ?? {})).toEqual(['show_tags']);
  });

  it('is only offered when recipes open inside the card', async () => {
    expect(toggles(await mountEditor({ recipe_view: 'browser' })).size).toBe(0);
  });
});
