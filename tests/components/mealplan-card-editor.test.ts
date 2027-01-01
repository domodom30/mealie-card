// @vitest-environment jsdom
import { afterEach, describe, expect, it } from 'vitest';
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
