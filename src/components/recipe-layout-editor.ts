import { html, LitElement, nothing, TemplateResult } from 'lit';
import { property } from 'lit/decorators.js';
import { editorStyles } from '../styles/editor.styles';
import {
  RECIPE_COLLAPSIBLE_SECTIONS,
  RECIPE_IMAGE_POSITIONS,
  RECIPE_IMAGE_SIZES,
  RECIPE_ZONES,
  type HomeAssistant,
  type RecipeCollapsibleSection,
  type RecipeDetailOptions,
  type RecipeElement,
  type RecipeLayoutOptions,
  type ValueChangedEvent,
} from '../types';
import { defineOnce } from '../utils/define-once.js';
import { renderBool, renderSelect } from '../utils/editor-renders';
import { fireEvent } from '../utils/fire-event.js';
import { LocalizableMixin } from '../utils/localize-mixin.js';
import {
  collapsedSections,
  DEFAULT_CONTENT_MAX_WIDTH,
  MAX_CONTENT_MAX_WIDTH,
  MIN_CONTENT_MAX_WIDTH,
  moveRecipeElement,
  resolveRecipeZones,
  type RecipeZones,
} from '../utils/recipe-layout.js';

export interface RecipeDialogOptions {
  recipe_details?: Partial<RecipeDetailOptions>;
  recipe_layout?: RecipeLayoutOptions;
}

type DetailKey = keyof RecipeDetailOptions;
type MoveStep = -1 | 1;

const ELEMENT_FIELDS: Record<RecipeElement, { key: DetailKey; labelKey: string }> = {
  rating: { key: 'show_rating', labelKey: 'editor.show_rating' },
  favorite: { key: 'show_favorite', labelKey: 'editor.show_favorite' },
  description: { key: 'show_description', labelKey: 'editor.show_description' },
  categories: { key: 'show_categories', labelKey: 'editor.show_categories' },
  tags: { key: 'show_tags', labelKey: 'editor.show_tags' },
  source: { key: 'show_source', labelKey: 'dialog.recipe_source' },
  times: { key: 'show_times', labelKey: 'dialog.times' },
  ingredients: { key: 'show_ingredients', labelKey: 'dialog.ingredients' },
  instructions: { key: 'show_instructions', labelKey: 'dialog.instructions' },
  notes: { key: 'show_notes', labelKey: 'dialog.notes' },
  nutrition: { key: 'show_nutrition', labelKey: 'dialog.nutrition' },
};

@defineOnce('mealie-recipe-layout-editor')
export class MealieRecipeLayoutEditor extends LocalizableMixin(LitElement) {
  @property({ attribute: false }) public hass!: HomeAssistant;
  @property({ attribute: false }) options: RecipeDialogOptions = {};
  @property({ attribute: false }) details!: RecipeDetailOptions;
  @property({ type: Boolean }) imageAllowed = false;
  @property({ type: Boolean }) favoriteAvailable = false;

  private _focusAfterMove: { element: RecipeElement; step: MoveStep } | null = null;

  static readonly styles = editorStyles;

  private get _layout(): RecipeLayoutOptions {
    return this.options.recipe_layout ?? {};
  }

  private get _zones(): RecipeZones {
    const zones = resolveRecipeZones(this._layout);
    if (this.favoriteAvailable) return zones;
    return Object.fromEntries(RECIPE_ZONES.map((zone) => [zone, zones[zone].filter((element) => element !== 'favorite')])) as RecipeZones;
  }

  private _commit(options: RecipeDialogOptions): void {
    fireEvent(this, 'recipe-options-changed', options);
  }

  private _setDetail(key: DetailKey, shown: boolean): void {
    this._commit({ ...this.options, recipe_details: { ...this.options.recipe_details, [key]: shown } });
  }

  private _setLayout(changes: RecipeLayoutOptions): void {
    this._commit({ ...this.options, recipe_layout: { ...this._layout, ...changes } });
  }

  private _move(element: RecipeElement, step: MoveStep): void {
    this._focusAfterMove = { element, step };
    this._setLayout(moveRecipeElement(this._zones, element, step));
  }

  protected updated(changedProps: Map<string, unknown>): void {
    super.updated(changedProps);
    if (!this._focusAfterMove || !changedProps.has('options')) return;
    const { element, step } = this._focusAfterMove;
    this._focusAfterMove = null;
    const buttons = [...this.renderRoot.querySelectorAll<HTMLButtonElement>(`[data-element="${element}"] .layout-move`)];
    const [up, down] = buttons;
    const moved = step < 0 ? up : down;
    (moved?.disabled ? (step < 0 ? down : up) : moved)?.focus();
  }

  private _renderMoveButton(element: RecipeElement, label: string, step: MoveStep, disabled: boolean): TemplateResult {
    const text = `${this.localize(step < 0 ? 'editor.move_up' : 'editor.move_down')} : ${label}`;
    return html`
      <button type="button" class="layout-move" aria-label=${text} title=${text} ?disabled=${disabled} @click=${() => this._move(element, step)}>
        <ha-icon icon=${step < 0 ? 'mdi:arrow-up' : 'mdi:arrow-down'}></ha-icon>
      </button>
    `;
  }

  private _renderElement(element: RecipeElement, isFirst: boolean, isLast: boolean): TemplateResult {
    const { key, labelKey } = ELEMENT_FIELDS[element];
    const label = this.localize(labelKey);
    return html`
      <div class="layout-row" data-element=${element}>
        ${this._renderMoveButton(element, label, -1, isFirst)} ${this._renderMoveButton(element, label, 1, isLast)}
        ${renderBool(this.details[key], label, (shown) => this._setDetail(key, shown))}
      </div>
    `;
  }

  private _renderZones(): TemplateResult {
    const zones = this._zones;
    return html`${RECIPE_ZONES.map(
      (zone, zoneIndex) => html`
        <div class="layout-zone" role="group" aria-label=${this.localize(`editor.zone_${zone}`)}>
          <div class="layout-zone-title">${this.localize(`editor.zone_${zone}`)}</div>
          ${zones[zone].length
            ? zones[zone].map((element, index) =>
                this._renderElement(
                  element,
                  zoneIndex === 0 && index === 0,
                  zoneIndex === RECIPE_ZONES.length - 1 && index === zones[zone].length - 1
                )
              )
            : html`<div class="layout-zone-empty">${this.localize('editor.zone_empty')}</div>`}
        </div>
      `
    )}`;
  }

  private _renderImageOptions(): TemplateResult {
    const shown = this.details.show_image && this.imageAllowed;
    return html`
      ${renderBool(shown, this.localize('editor.show_image'), (v) => this._setDetail('show_image', v), !this.imageAllowed)}
      ${shown
        ? html`
            ${renderSelect(
              this.hass,
              this._layout.image_size ?? 'medium',
              this.localize('editor.image_size'),
              RECIPE_IMAGE_SIZES.map((value) => ({ value, label: this.localize(`editor.image_size_${value}`) })),
              (image_size) => this._setLayout({ image_size })
            )}
            ${renderSelect(
              this.hass,
              this._layout.image_position ?? 'left',
              this.localize('editor.image_position'),
              RECIPE_IMAGE_POSITIONS.map((value) => ({ value, label: this.localize(`editor.image_position_${value}`) })),
              (image_position) => this._setLayout({ image_position })
            )}
          `
        : nothing}
    `;
  }

  private _renderCollapsedSections(): TemplateResult {
    const options = RECIPE_COLLAPSIBLE_SECTIONS.map((value) => ({ value, label: this.localize(ELEMENT_FIELDS[value].labelKey) }));
    return html`
      <ha-selector
        .hass=${this.hass}
        .selector=${{ select: { multiple: true, mode: 'list', options } }}
        .value=${[...collapsedSections(this._layout)]}
        .label=${this.localize('editor.collapsed_sections')}
        .required=${false}
        @value-changed=${(e: ValueChangedEvent<RecipeCollapsibleSection[] | undefined>) => this._setLayout({ collapsed: e.detail.value ?? [] })}
      ></ha-selector>
    `;
  }

  private _renderMaxWidth(): TemplateResult {
    return html`
      <ha-selector
        .hass=${this.hass}
        .selector=${{ number: { min: MIN_CONTENT_MAX_WIDTH, max: MAX_CONTENT_MAX_WIDTH, step: 50, mode: 'box', unit_of_measurement: 'px' } }}
        .value=${this._layout.max_width ?? DEFAULT_CONTENT_MAX_WIDTH}
        .label=${this.localize('editor.content_max_width')}
        .required=${false}
        @value-changed=${(e: ValueChangedEvent<number | undefined>) => this._setLayout({ max_width: e.detail.value })}
      ></ha-selector>
    `;
  }

  protected render(): TemplateResult | typeof nothing {
    if (!this.hass || !this.details) return nothing;
    const customised = !!this.options.recipe_details || !!this.options.recipe_layout;
    return html`
      <div class="layout-editor">
        ${this._renderImageOptions()} ${renderBool(this.details.show_servings, this.localize('editor.show_servings'), (v) => this._setDetail('show_servings', v))}
        ${this._renderZones()} ${this._renderCollapsedSections()} ${this._renderMaxWidth()}
        ${customised
          ? html`<ha-button size="s" appearance="plain" @click=${() => this._commit({})}>
              <ha-icon slot="start" icon="mdi:restore"></ha-icon>${this.localize('editor.reset_recipe_layout')}
            </ha-button>`
          : nothing}
      </div>
    `;
  }
}
