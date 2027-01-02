import { html, nothing, TemplateResult } from 'lit';
import { property, state } from 'lit/decorators.js';
import { classMap } from 'lit/directives/class-map.js';
import { styleMap } from 'lit/directives/style-map.js';
import { DIALOG_IMAGE_APPEARANCE, RecipeRenderMixin } from '../utils/recipe-render-mixin';
import { getRecipe, type MealieShoppingList } from '../utils/mealie-api.js';
import { ShoppingListsController } from '../utils/shopping-lists-controller.js';
import { formatIngredientText } from '../utils/format.js';
import { FAVORITE_TOGGLED, RECIPE_RATED, SHOPPING_LIST_UPDATED, subscribeMealieEvent, Unsubscribe } from '../utils/events.js';
import {
  RECIPE_IMAGE_POSITIONS,
  RECIPE_ZONES,
  type MealieRecipe,
  type MealieRecipeCardConfig,
  type RecipeCollapsibleSection,
  type RecipeDetailOptions,
  type RecipeElement,
  type RecipeIngredient,
  type RecipeInstruction,
  type RecipeLayoutOptions,
  type RecipeLike,
  type RecipeZone,
  type ValueChangedEvent,
} from '../types';
import { collapsedSections, recipeLayoutStyles, resolveRecipeZones } from '../utils/recipe-layout.js';
import type { CookTimerStore } from '../utils/cook-timers.js';
import type { HASSDomEvent } from '../utils/fire-event.js';
import { renderCheckableIngredient, renderIngredientSectionTitle } from '../utils/ingredient-render.js';
import { addIngredient } from '../utils/shopping-ingredients.js';
import { nutritionRows } from '../utils/nutrition.js';
import { resolveRecipeDetails } from '../utils/recipe-details.js';
import { generalNotes, renderNotes } from '../utils/recipe-notes.js';
import { MealieBaseDialog } from './base-dialog.js';
import './shopping-list-dialog';
import './cook-mode';
import { defineOnce } from '../utils/define-once.js';
import { isHttpUrl, openRecipeInBrowser } from '../utils/mealie-url.js';
import type { LovelaceCardElement } from '../types/window';

type ElementContent = TemplateResult | typeof nothing;

interface RenderedZone {
  elements: RecipeElement[];
  content: ElementContent;
}

const INLINE_ELEMENTS: ReadonlySet<RecipeElement> = new Set(['rating', 'favorite', 'categories', 'tags', 'source']);

function groupInlineElements(shown: readonly { element: RecipeElement; content: ElementContent }[]): ElementContent[] {
  const groups: { inline: boolean; contents: ElementContent[] }[] = [];
  for (const { element, content } of shown) {
    const inline = INLINE_ELEMENTS.has(element);
    const last = groups[groups.length - 1];
    if (inline && last?.inline) last.contents.push(content);
    else groups.push({ inline, contents: [content] });
  }
  return groups.map(({ inline, contents }) => (inline ? html`<div class="recipe-inline">${contents}</div>` : html`${contents}`));
}

function imagePosition(layout?: RecipeLayoutOptions): string {
  return RECIPE_IMAGE_POSITIONS.find((position) => position === layout?.image_position) ?? 'left';
}

@defineOnce('mealie-recipe-dialog')
export class MealieRecipeDialog extends RecipeRenderMixin(MealieBaseDialog) {
  @property({ attribute: false }) config: Partial<MealieRecipeCardConfig> = {};
  @property({ attribute: false }) recipe: RecipeLike | null = null;
  @property({ attribute: false }) isFavorite: boolean | null = null;
  @property() defaultShoppingListId: string | null = null;
  @property({ attribute: false }) timerStore: CookTimerStore | null = null;

  @state() private _detail: MealieRecipe | null = null;
  @state() private _servings = 0;
  @state() private _shoppingDialogOpen = false;
  @state() private _webviewCard: LovelaceCardElement | null = null;
  @state() private _cooking = false;
  @state() private _checkedIngredients: ReadonlySet<number> = new Set();
  @state() private _shoppingSelection: ReadonlySet<number> = new Set();
  @state() private _openedSections: ReadonlySet<RecipeCollapsibleSection> = new Set();
  private readonly _shoppingLists = new ShoppingListsController(this);
  private _baseServings = 0;
  private _loadToken = 0;
  private _unsubscribers: Unsubscribe[] = [];

  private get _details(): RecipeDetailOptions {
    return resolveRecipeDetails(this.config);
  }

  private get _slug(): string | undefined {
    return this._detail?.slug ?? this.recipe?.slug;
  }

  private get _webUrl(): string | null {
    return this.recipeWebUrl(this.recipe);
  }

  private get _isWebview(): boolean {
    return this.config.recipe_view === 'webview' && !!this._webUrl && !!window.loadCardHelpers;
  }

  private get _scale(): number {
    return this._baseServings > 0 ? this._servings / this._baseServings : 1;
  }

  private get _lang(): string {
    return this.hass?.locale?.language ?? 'en';
  }

  private get _shoppingTargets(): MealieShoppingList[] {
    return this._shoppingLists.lists.filter((list) => !!list.entity_id);
  }

  private get _shoppingTarget(): MealieShoppingList | undefined {
    const selected = this._shoppingLists.selected;
    return selected?.entity_id ? selected : this._shoppingTargets[0];
  }

  private get _canCook(): boolean {
    return !this._isWebview && !!this._detail?.instructions?.length;
  }

  connectedCallback(): void {
    super.connectedCallback();
    this._unsubscribers = [
      subscribeMealieEvent(RECIPE_RATED, ({ slug, rating }) => {
        if (this._detail?.slug === slug) {
          this._detail = { ...this._detail, rating };
        }
      }),
      subscribeMealieEvent(FAVORITE_TOGGLED, ({ slug, favorite }) => {
        if (this._favorites.get(slug) === favorite) return;
        this._favorites = new Map(this._favorites).set(slug, favorite);
      }),
    ];
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    this._unsubscribers.forEach((unsubscribe) => unsubscribe());
    this._unsubscribers = [];
  }

  protected onOpen(): void {
    this._openedSections = new Set();
    this._shoppingDialogOpen = false;
    this._cooking = false;
    if (this.hass) void this._shoppingLists.load(this.hass, this.configEntryId, this.defaultShoppingListId);
  }

  protected updated(changedProps: Map<string, unknown>): void {
    super.updated(changedProps);

    if (changedProps.has('hass') && this._webviewCard) this._webviewCard.hass = this.hass;

    if (!this.open || !this.recipe) return;

    if (changedProps.has('recipe')) {
      this._detail = null;
      this._webviewCard = null;
      this._cooking = false;
      this._checkedIngredients = new Set();
      this._shoppingSelection = new Set();
    }

    if (!changedProps.has('open') && !changedProps.has('recipe')) return;

    if (this._isWebview) {
      if (!this._webviewCard) void this._loadWebview();
      return;
    }

    if (!this._detail) void this.loadData();
  }

  private async _loadWebview(): Promise<void> {
    const url = this._webUrl;
    const loadHelpers = window.loadCardHelpers;
    if (!url || !loadHelpers) return;

    const token = (this._loadToken += 1);
    this._loading = true;
    this.error = null;
    try {
      const helpers = await loadHelpers();
      const card = await helpers.createCardElement({ type: 'iframe', url, aspect_ratio: '125%' });
      if (token !== this._loadToken) return;

      card.hass = this.hass;
      this._webviewCard = card;
    } catch (err) {
      if (token !== this._loadToken) return;
      this.handleError(err);
    } finally {
      if (token === this._loadToken) this._loading = false;
    }
  }

  protected async loadData(): Promise<void> {
    if (!this.open || !this.recipe || !this.hass) return;

    const recipeId = this.recipe.slug ?? this.recipe.recipe_id;
    if (!recipeId) return;

    const token = (this._loadToken += 1);
    this._loading = true;
    this.error = null;
    try {
      const detail = await getRecipe(this.hass, recipeId, this.configEntryId ?? undefined);
      if (token !== this._loadToken) return;

      this._detail = detail;
      this._baseServings = detail?.recipe_servings ?? 0;
      this._servings = this._baseServings;

      const slug = this._slug;
      if (slug) {
        this._favorites = new Map(this._favorites).set(slug, this.isFavorite ?? this._favorites.get(slug) ?? false);
      }
      this._initialized = true;
    } catch (err) {
      if (token !== this._loadToken) return;
      this.handleError(err);
    } finally {
      if (token === this._loadToken) this._loading = false;
    }
  }

  private _renderServingsControl(): TemplateResult | typeof nothing {
    if (this._baseServings <= 0) return nothing;
    return html`
      <div class="dialog-servings-control">
        <ha-icon-button
          class="dialog-servings-btn"
          .label=${this.localize('dialog.decrease_servings')}
          .disabled=${this._servings <= 1}
          @click=${() => {
            this._servings = Math.max(1, this._servings - 1);
          }}
        >
          <ha-icon icon="mdi:minus"></ha-icon>
        </ha-icon-button>
        <span class="dialog-servings-value">${this._servings} ${this.localize('dialog.servings')}</span>
        <ha-icon-button
          class="dialog-servings-btn"
          .label=${this.localize('dialog.increase_servings')}
          @click=${() => {
            this._servings = this._servings + 1;
          }}
        >
          <ha-icon icon="mdi:plus"></ha-icon>
        </ha-icon-button>
      </div>
    `;
  }

  private _toggleIngredient(index: number): void {
    const next = new Set(this._checkedIngredients);
    if (!next.delete(index)) next.add(index);
    this._checkedIngredients = next;
  }

  private readonly _onIngredientToggled = (event: HASSDomEvent<{ index: number }>): void => {
    event.stopPropagation();
    this._toggleIngredient(event.detail.index);
  };

  private _ingredientText(ingredient: RecipeIngredient): string {
    return formatIngredientText(ingredient, this._scale, true, this._lang);
  }

  private _toggleShoppingIngredient(index: number): void {
    const next = new Set(this._shoppingSelection);
    if (!next.delete(index)) next.add(index);
    this._shoppingSelection = next;
  }

  private async _addIngredients(entityId: string, selected: readonly (readonly [number, RecipeIngredient])[]): Promise<void> {
    for (const [index, ingredient] of selected) {
      await addIngredient(this.hass, entityId, ingredient, { scale: this._scale, language: this._lang });
      this._unselectShoppingIngredient(index);
    }
  }

  private _unselectShoppingIngredient(index: number): void {
    const next = new Set(this._shoppingSelection);
    next.delete(index);
    this._shoppingSelection = next;
  }

  private _countLabel(singularKey: string, pluralKey: string, count: number): string {
    return count === 1 ? this.localize(singularKey) : this.localize(pluralKey, '{count}', String(count));
  }

  private _addSelectedIngredients(recipe: MealieRecipe): void {
    const entityId = this._shoppingTarget?.entity_id;
    const selected = [...(recipe.ingredients ?? []).entries()].filter(([index]) => this._shoppingSelection.has(index));
    if (!entityId || !selected.length) return;

    void this.submit({
      run: () => this._addIngredients(entityId, selected),
      success: () => this._countLabel('dialog.ingredient_added_to_shopping_list', 'dialog.ingredients_added_to_shopping_list', selected.length),
      errorKey: 'error.error_updating_shopping_list',
      signal: SHOPPING_LIST_UPDATED,
      signalOnFailure: true,
      closeOnSuccess: false,
    });
  }

  private _renderShoppingListChoice(): TemplateResult | typeof nothing {
    const targets = this._shoppingTargets;
    const hasDefault = targets.some((list) => list.id === this.defaultShoppingListId);
    if (hasDefault || targets.length < 2) return nothing;
    return html`
      <ha-selector
        .hass=${this.hass}
        .selector=${{ select: { mode: 'dropdown', options: targets.map((list) => ({ value: list.id, label: list.name })) } }}
        .value=${this._shoppingTarget?.id ?? ''}
        .label=${this.localize('dialog.select_shopping_list')}
        .required=${false}
        @value-changed=${(e: ValueChangedEvent<string>) => this._shoppingLists.select(e.detail.value)}
      ></ha-selector>
    `;
  }

  private _renderShoppingBar(recipe: MealieRecipe): TemplateResult | typeof nothing {
    const count = this._shoppingSelection.size;
    if (!count) return nothing;
    return html`
      <div class="ingredient-shopping-bar">
        ${this._renderShoppingListChoice()}
        <ha-button size="s" variant="brand" appearance="accent" ?disabled=${this._submitting} @click=${() => this._addSelectedIngredients(recipe)}>
          <ha-icon slot="start" icon="mdi:cart-plus"></ha-icon>
          ${this._countLabel('dialog.add_ingredient_to_shopping_list', 'dialog.add_ingredients_to_shopping_list', count)}
        </ha-button>
      </div>
    `;
  }

  private _renderPlainIngredients(ingredients: RecipeIngredient[]): TemplateResult {
    return html`<ul>
      ${ingredients.map(
        (ingredient) =>
          html`${renderIngredientSectionTitle(ingredient.title)}
            <li>${this._ingredientText(ingredient)}</li>`
      )}
    </ul>`;
  }

  private _renderIngredients(recipe: MealieRecipe): TemplateResult {
    const ingredients = recipe.ingredients ?? [];
    if (!this._shoppingTargets.length) return this._renderPlainIngredients(ingredients);
    return html`
      <div class="ingredient-list dialog-ingredient-list">
        ${ingredients.map(
          (ingredient, index) =>
            html`${renderIngredientSectionTitle(ingredient.title)}${renderCheckableIngredient(
              this._ingredientText(ingredient),
              this._shoppingSelection.has(index),
              () => this._toggleShoppingIngredient(index)
            )}`
        )}
      </div>
      ${this._renderShoppingBar(recipe)}
    `;
  }

  private _renderSourceLink(recipe: MealieRecipe): TemplateResult | typeof nothing {
    const url = recipe.original_url;
    if (!url || !isHttpUrl(url)) return nothing;
    return html`
      <a class="recipe-source-link" href=${url} target="_blank" rel="noopener noreferrer">
        <ha-icon icon="mdi:link-variant"></ha-icon>${this.localize('dialog.recipe_source')}
      </a>
    `;
  }

  private _renderCookToggle(): TemplateResult | typeof nothing {
    if (!this._canCook) return nothing;
    return html`
      <ha-icon-button
        slot="headerActionItems"
        .label=${this.localize(this._cooking ? 'dialog.exit_cooking' : 'dialog.start_cooking')}
        @click=${() => {
          this._cooking = !this._cooking;
        }}
      >
        <ha-icon icon=${this._cooking ? 'mdi:close-circle-outline' : 'mdi:chef-hat'}></ha-icon>
      </ha-icon-button>
    `;
  }

  private _renderCookMode(): TemplateResult {
    return html`
      <div class="dialog-body">
        ${this._renderServingsControl()}
        <mealie-cook-mode
          .hass=${this.hass}
          .recipe=${this._detail}
          .scale=${this._scale}
          .timerStore=${this.timerStore}
          .checkedIngredients=${this._checkedIngredients}
          @ingredient-toggled=${this._onIngredientToggled}
        ></mealie-cook-mode>
      </div>
    `;
  }

  private _renderBody(): TemplateResult | typeof nothing {
    if (this._isWebview) return this._renderWebview();
    if (!this._detail) return nothing;
    return this._cooking ? this._renderCookMode() : this._renderDetail();
  }

  private _renderInstruction({ title, text, recipe_notes }: RecipeInstruction, index: number, showNotes: boolean): TemplateResult {
    return html`
      <li class="recipe-step">
        <span class="recipe-step-number" aria-hidden="true">${index + 1}</span>
        <div class="recipe-step-body">
          ${title ? html`<strong class="recipe-step-title">${title}</strong>` : nothing}
          <p class="recipe-step-text">${text ?? ''}</p>
          ${showNotes ? renderNotes(recipe_notes) : nothing}
        </div>
      </li>
    `;
  }

  private _renderTimeChips(recipe: MealieRecipe): TemplateResult | typeof nothing {
    const timeRows = this.buildTimeRows(recipe);
    if (!timeRows.length) return nothing;
    return html`
      <div class="recipe-time-chips" role="list" aria-label=${this.localize('dialog.times')}>
        ${timeRows.map(
          (row) => html`
            <div class="recipe-time-chip" role="listitem">
              <ha-icon icon=${row.icon}></ha-icon>
              <span class="recipe-time-chip-label">${row.label}</span>
              <span class="recipe-time-chip-value">${row.value}</span>
            </div>
          `
        )}
      </div>
    `;
  }

  private _renderServings(recipe: MealieRecipe): ElementContent {
    if (this._baseServings > 0) return this._renderServingsControl();
    const servings = this.renderServings(recipe, true);
    return servings === nothing ? nothing : html`<span class="recipe-yield">${servings}</span>`;
  }

  private _toggleSection(section: RecipeCollapsibleSection): void {
    const next = new Set(this._openedSections);
    if (!next.delete(section)) next.add(section);
    this._openedSections = next;
  }

  private _renderSection(
    section: RecipeCollapsibleSection,
    icon: string,
    label: string,
    content: TemplateResult,
    headerActions: ElementContent = nothing
  ): TemplateResult {
    const collapsible = collapsedSections(this.config.recipe_layout).has(section);
    return this.renderDetailsSection(icon, label, content, {
      headerActions,
      sectionClass: `recipe-${section}-section`,
      collapsible,
      open: !collapsible || this._openedSections.has(section),
      onToggle: () => this._toggleSection(section),
    });
  }

  private _renderIngredientsSection(recipe: MealieRecipe, details: RecipeDetailOptions): TemplateResult | typeof nothing {
    if (!details.show_ingredients || !recipe.ingredients?.length) return nothing;
    return this._renderSection(
      'ingredients',
      'mdi:food-apple',
      this.localize('dialog.ingredients'),
      this._renderIngredients(recipe),
      details.show_servings ? this._renderServings(recipe) : nothing
    );
  }

  private _renderInstructionsSection(recipe: MealieRecipe, details: RecipeDetailOptions): TemplateResult | typeof nothing {
    if (!details.show_instructions || !recipe.instructions?.length) return nothing;
    return this._renderSection(
      'instructions',
      'mdi:chef-hat',
      this.localize('dialog.instructions'),
      html`<ol class="recipe-steps">
        ${recipe.instructions.map((instruction, index) => this._renderInstruction(instruction, index, details.show_notes))}
      </ol>`
    );
  }

  private _renderNotesSection(recipe: MealieRecipe): TemplateResult | typeof nothing {
    const notes = generalNotes(recipe);
    if (!notes.length) return nothing;
    return this._renderSection(
      'notes',
      'mdi:note-text-outline',
      this.localize('dialog.notes'),
      html`<div class="recipe-notes">${renderNotes(notes)}</div>`
    );
  }

  private _renderNutritionSection(recipe: MealieRecipe): TemplateResult | typeof nothing {
    const rows = nutritionRows(recipe.nutrition, this._lang);
    if (!rows.length) return nothing;
    return this._renderSection(
      'nutrition',
      'mdi:nutrition',
      this.localize('dialog.nutrition'),
      html`<dl class="recipe-nutrition">
        ${rows.map(
          ({ labelKey, value }) => html`
            <div class="recipe-nutrient">
              <dt>${this.localize(labelKey)}</dt>
              <dd>${value}</dd>
            </div>
          `
        )}
      </dl>`
    );
  }

  private _renderElement(element: RecipeElement, recipe: MealieRecipe, details: RecipeDetailOptions): ElementContent {
    switch (element) {
      case 'rating':
        return this._renderInteractiveRating(recipe, details.show_rating, this.configEntryId);
      case 'favorite':
        return this.renderFavoriteButton(recipe, details.show_favorite && this.isFavorite !== null, this.configEntryId);
      case 'description':
        return this.renderRecipeDescription(recipe.description ?? '', details.show_description);
      case 'categories':
        return this.renderRecipeTags(recipe, { show_categories: details.show_categories, show_tags: false });
      case 'tags':
        return this.renderRecipeTags(recipe, { show_categories: false, show_tags: details.show_tags });
      case 'source':
        return details.show_source ? this._renderSourceLink(recipe) : nothing;
      case 'times':
        return details.show_times ? this._renderTimeChips(recipe) : nothing;
      case 'ingredients':
        return this._renderIngredientsSection(recipe, details);
      case 'instructions':
        return this._renderInstructionsSection(recipe, details);
      case 'notes':
        return details.show_notes ? this._renderNotesSection(recipe) : nothing;
      case 'nutrition':
        return details.show_nutrition ? this._renderNutritionSection(recipe) : nothing;
    }
  }

  private _renderZones(recipe: MealieRecipe, details: RecipeDetailOptions): Record<RecipeZone, RenderedZone> {
    const zones = resolveRecipeZones(this.config.recipe_layout);
    const renderZone = (zone: RecipeZone): RenderedZone => {
      const shown = zones[zone].flatMap((element) => {
        const content = this._renderElement(element, recipe, details);
        return content === nothing ? [] : [{ element, content }];
      });
      return {
        elements: shown.map(({ element }) => element),
        content: shown.length ? html`<div class="recipe-zone zone-${zone}">${groupInlineElements(shown)}</div>` : nothing,
      };
    };
    return Object.fromEntries(RECIPE_ZONES.map((zone) => [zone, renderZone(zone)])) as Record<RecipeZone, RenderedZone>;
  }

  private _renderHero(recipe: MealieRecipe, details: RecipeDetailOptions, below: RenderedZone, beside: RenderedZone): ElementContent {
    const image = this.renderRecipeImage(recipe, details.show_image, DIALOG_IMAGE_APPEARANCE);
    const hasMedia = image !== nothing || below.content !== nothing;
    if (!hasMedia && beside.content === nothing) return nothing;
    return html`
      <header class="recipe-hero image-${imagePosition(this.config.recipe_layout)}">
        ${hasMedia ? html`<div class="recipe-hero-media">${image} ${below.content}</div>` : nothing} ${beside.content}
      </header>
    `;
  }

  private _renderColumns(left: RenderedZone, right: RenderedZone): ElementContent {
    if (left.content === nothing && right.content === nothing) return nothing;
    const columns = [left, right].filter(({ content }) => content !== nothing);
    return html`
      <div class="recipe-detail-columns ${columns.length > 1 ? 'two-columns' : ''}">
        ${columns.map(
          ({ elements, content }) => html`
            <div
              class=${classMap({
                'recipe-column': true,
                'main-column': elements.includes('instructions'),
                'sticky-column': elements.length === 1 && elements[0] === 'ingredients',
              })}
            >
              ${content}
            </div>
          `
        )}
      </div>
    `;
  }

  private _renderDetail(): TemplateResult {
    const recipe = this._detail!;
    const details = this._details;
    const zones = this._renderZones(recipe, details);

    return html`
      <div class="dialog-body recipe-detail" style=${styleMap(recipeLayoutStyles(this.config.recipe_layout))}>
        ${this._renderHero(recipe, details, zones.below_image, zones.beside_image)} ${zones.top.content}
        ${this._renderColumns(zones.left, zones.right)} ${zones.bottom.content}
      </div>
    `;
  }

  private _renderWebview(): TemplateResult | typeof nothing {
    return this._webviewCard ? html`<div class="recipe-webview">${this._webviewCard}</div>` : nothing;
  }

  private _renderOpenInMealieButton(): TemplateResult | typeof nothing {
    const url = this._webUrl;
    if (!url || this.config.recipe_view !== 'webview') return nothing;

    return html`
      <ha-icon-button slot="headerActionItems" .label=${this.localize('dialog.open_in_mealie')} @click=${() => openRecipeInBrowser(url)}>
        <ha-icon icon="mdi:open-in-new"></ha-icon>
      </ha-icon-button>
    `;
  }

  protected render(): TemplateResult | typeof nothing {
    if (!this.open || !this.recipe) return nothing;

    return html`
      <ha-dialog .open=${true} width="full" .hass=${this.hass} @closed=${this._close}>
        <span slot="headerTitle">${this.recipe.name}</span>
        ${this._renderCookToggle()} ${this._renderOpenInMealieButton()}
        ${this._slug && this.supports('shopping_list')
          ? html`
              <ha-icon-button
                slot="headerActionItems"
                .label=${this.localize('dialog.add_to_shopping_list')}
                @click=${() => {
                  this._shoppingDialogOpen = true;
                }}
              >
                <ha-icon icon="mdi:cart-plus"></ha-icon>
              </ha-icon-button>
            `
          : nothing}
        ${this._loading ? this.renderLoadingIndicator() : nothing} ${this.error ? html`<ha-alert alert-type="error">${this.error}</ha-alert>` : nothing}
        ${this._renderBody()}
      </ha-dialog>

      <mealie-shopping-list-dialog
        .hass=${this.hass}
        .recipe=${this._detail ?? this.recipe}
        .configEntryId=${this.configEntryId}
        .defaultShoppingListId=${this.defaultShoppingListId}
        ?open=${this._shoppingDialogOpen}
        @dialog-closed=${() => {
          this._shoppingDialogOpen = false;
        }}
      ></mealie-shopping-list-dialog>
    `;
  }
}
