import { html, nothing, TemplateResult } from 'lit';
import type { MealieMealplanCardConfig, MealplanCardAction, ValueChangedEvent } from '../types';
import { renderBool } from '../utils/editor-renders';
import { isValidDayRange } from '../utils/date.js';
import { entryTypeOptions } from '../utils/format.js';
import { BaseMealieCardEditor, type PressActionDefaults } from './base-card-editor';
import { localizeForLang } from '../utils/translate.js';
import { canonicalLanguage } from '../utils/language.js';
import { defineOnce } from '../utils/define-once.js';
import { isFeatureSupported } from '../utils/mealie-capabilities.js';
import { DEFAULT_DOUBLE_TAP_ACTION, DEFAULT_MEALPLAN_HOLD_ACTION, DEFAULT_MEALPLAN_TAP_ACTION } from '../config.card.js';

const MEALPLAN_CARD_ACTIONS: readonly MealplanCardAction[] = ['view_recipe', 'add_to_shopping_list', 'edit_mealplan', 'delete_mealplan'];

const MEALPLAN_PRESS_DEFAULTS: PressActionDefaults = {
  recipe_tap_action: DEFAULT_MEALPLAN_TAP_ACTION,
  recipe_double_tap_action: DEFAULT_DOUBLE_TAP_ACTION,
  recipe_hold_action: DEFAULT_MEALPLAN_HOLD_ACTION,
};

function normalizeDayOffset(value: number | string | undefined): number | string {
  const raw = String(value ?? '').trim();
  return /^\d{1,3}$/.test(raw) ? Number(raw) : raw;
}

function formatDaysRange(dayOffset: number | string | undefined, daysToShow: number | undefined): string {
  if (typeof dayOffset === 'string') return dayOffset;
  const start = Math.max(0, Math.floor(dayOffset ?? 0));
  const count = Math.max(1, Math.floor(daysToShow ?? 1));
  return count > 1 ? `${start}-${start + count - 1}` : String(start);
}

@defineOnce('mealie-card-editor')
export class MealieMealplanCardEditor extends BaseMealieCardEditor<MealieMealplanCardConfig> {
  private get _columnsOptions() {
    return [2, 3, 4].map((count) => ({ value: String(count), label: String(count) }));
  }

  private _columnsField(name: string) {
    return {
      name,
      selector: {
        select: {
          mode: 'dropdown',
          options: this._columnsOptions,
        },
      },
    };
  }

  private get _schemaLayout() {
    const daysRangeField = {
      name: 'day_offset',
      selector: { text: {} },
    };

    const layoutModeField = {
      name: 'layout_mode',
      selector: {
        select: {
          mode: 'dropdown',
          options: [
            { value: 'vertical', label: this.localize('editor.layout_vertical') },
            { value: 'horizontal', label: this.localize('editor.layout_horizontal') },
            { value: 'side_by_side', label: this.localize('editor.layout_side_by_side') },
            { value: 'both', label: this.localize('editor.layout_days_and_meals_side_by_side') },
          ],
        },
      },
    };

    const dayHeaderFormatField = {
      name: 'day_header_format',
      selector: {
        select: {
          mode: 'dropdown',
          options: [
            { value: 'long', label: this.localize('editor.day_header_format_long') },
            { value: 'short', label: this.localize('editor.day_header_format_short') },
            { value: 'weekday', label: this.localize('editor.day_header_format_weekday') },
          ],
        },
      },
    };

    return [
      {
        type: 'expandable',
        title: this.localize('editor.settings_title_layout'),
        icon: 'mdi:view-grid-outline',
        schema: [
          daysRangeField,
          layoutModeField,
          dayHeaderFormatField,
          ...(this.config.days_layout === 'horizontal' ? [this._columnsField('days_columns')] : []),
          ...(this.config.recipes_layout === 'horizontal' ? [this._columnsField('recipes_columns')] : []),
        ],
      },
    ];
  }

  private _toggleEntryType(type: string): void {
    const current = new Set(this.config.entry_types ?? []);
    if (current.has(type)) {
      current.delete(type);
    } else {
      current.add(type);
    }
    this._commitConfig({ ...this.config, entry_types: [...current] });
  }

  private readonly _localizeCardLanguage = (key: string): string =>
    localizeForLang(canonicalLanguage(this.config?.language) ?? this.hass?.locale?.language ?? 'en', key);

  private _renderEntryTypes(): TemplateResult {
    const selected = new Set(this.config.entry_types ?? []);
    return html`
      <div class="entry-type-chips">
        ${entryTypeOptions(this._localizeCardLanguage).map(
          ({ value, label }) => html`
            <button class="entry-chip ${selected.has(value) ? 'active' : ''}" @click=${() => this._toggleEntryType(value)}>${label}</button>
          `
        )}
      </div>
    `;
  }

  protected render(): TemplateResult {
    if (!this.hass || !this.config) return this.renderEditorLoading();

    return html`
      ${this.renderTopForm()}
      <ha-expansion-panel outlined .header=${this.localize('editor.entry_types')}>
        <ha-icon slot="leading-icon" icon="mdi:silverware-fork-knife"></ha-icon>
        ${this._renderEntryTypes()}
      </ha-expansion-panel>

      ${this.renderImageDisplayOptions()} ${this.renderInfosDisplayOptions()} ${this.renderTimesDisplayOptions()} ${this.renderTimerOptions()} ${this.renderRecipeViewOptions()}
      ${this.renderLanguageOptions()}

      <ha-expansion-panel outlined .header=${this.localize('editor.settings_meal_actions')}>
        <ha-icon slot="leading-icon" icon="mdi:tune"></ha-icon>
        <div class="settings-fields">
          ${renderBool(this.config.show_add_recipe_button ?? true, this.localize('editor.show_add_recipe_button'), (v) =>
            this._setValue('show_add_recipe_button', v)
          )}
          ${renderBool(this.config.show_random_button ?? true, this.localize('editor.show_random_button'), (v) => this._setValue('show_random_button', v))}
          ${renderBool(this.config.show_note_button ?? true, this.localize('editor.show_note_button'), (v) => this._setValue('show_note_button', v))}
          ${renderBool(!!this.config.show_navigation, this.localize('editor.show_navigation'), (v) => this._setValue('show_navigation', v))}
          ${renderBool(
            !!this.config.show_plan_shopping_button,
            this.localize('editor.show_plan_shopping_button'),
            (v) => this._setValue('show_plan_shopping_button', v),
            !isFeatureSupported(this.hass, 'shopping_list')
          )}
        </div>
      </ha-expansion-panel>
      ${this.renderRecipeActionsPanel(MEALPLAN_CARD_ACTIONS, MEALPLAN_PRESS_DEFAULTS)}
      <ha-form
        .hass=${this.hass}
        .data=${{
          ...this.config,
          day_offset: formatDaysRange(this.config.day_offset, this.config.days_to_show),
          days_columns: String(this.config.days_columns ?? 2),
          recipes_columns: String(this.config.recipes_columns ?? 2),
          layout_mode: this._layoutMode(),
          day_header_format: this.config.day_header_format ?? 'long',
        }}
        .schema=${this._schemaLayout}
        .computeLabel=${this._computeLayoutLabel}
        .computeHelper=${this._computeLayoutHelper}
        @value-changed=${this._layoutChanged}
      ></ha-form>
      ${this._renderDaysRangeError()} ${this.renderVersion()}
    `;
  }

  private _renderDaysRangeError(): TemplateResult | typeof nothing {
    const { day_offset } = this.config;
    if (isValidDayRange(day_offset)) return nothing;
    return html`<ha-alert alert-type="error">${this.localize('editor.days_range_invalid', '{value}', String(day_offset))}</ha-alert>`;
  }

  private _layoutMode(): string {
    const daysSideBySide = this.config.days_layout === 'horizontal';
    const mealsSideBySide = this.config.recipes_layout === 'horizontal';
    if (daysSideBySide) return mealsSideBySide ? 'both' : 'side_by_side';
    return mealsSideBySide ? 'horizontal' : 'vertical';
  }

  private readonly _layoutChanged = (e: ValueChangedEvent<MealieMealplanCardConfig & { layout_mode?: string }>): void => {
    const { layout_mode, ...value } = e.detail.value;
    const newConfig = { ...value } as MealieMealplanCardConfig;
    newConfig.day_offset = normalizeDayOffset(newConfig.day_offset);
    delete newConfig.days_to_show;
    newConfig.days_columns = Number(newConfig.days_columns ?? 2);
    newConfig.recipes_columns = Number(newConfig.recipes_columns ?? 2);
    newConfig.days_layout = layout_mode === 'side_by_side' || layout_mode === 'both' ? 'horizontal' : 'vertical';
    newConfig.recipes_layout = layout_mode === 'horizontal' || layout_mode === 'both' ? 'horizontal' : 'vertical';
    if (!newConfig.config_entry_id) newConfig.show_image = false;
    this._commitConfig(newConfig);
  };

  private readonly _computeLayoutLabel = (schema: { name: string }): string => {
    const labels: Record<string, string> = {
      day_offset: this.localize('editor.days_range'),
      layout_mode: this.localize('editor.layout_mode'),
      day_header_format: this.localize('editor.day_header_format'),
      days_columns: this.localize('editor.days_columns'),
      recipes_columns: this.localize('editor.recipes_columns'),
    };
    return labels[schema.name] ?? schema.name;
  };

  private readonly _computeLayoutHelper = (schema: { name: string }): string | undefined => {
    return schema.name === 'day_offset' ? this.localize('editor.days_range_helper') : undefined;
  };
}
