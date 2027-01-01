import { html, nothing, TemplateResult } from 'lit';
import { property, state } from 'lit/decorators.js';
import { addRecipeToShoppingList, getRecipe } from '../utils/mealie-api.js';
import { ShoppingListsController } from '../utils/shopping-lists-controller.js';
import { formatIngredientText } from '../utils/format.js';
import { renderCheckableIngredient, renderIngredientSectionTitle } from '../utils/ingredient-render.js';
import { isFeatureSupported } from '../utils/mealie-capabilities.js';
import { addIngredient, expandSubRecipes } from '../utils/shopping-ingredients.js';
import type { RecipeIngredient, RecipeLike, ValueChangedEvent } from '../types.js';
import { MealieBaseDialog } from './base-dialog.js';
import { defineOnce } from '../utils/define-once.js';
import { SHOPPING_LIST_UPDATED } from '../utils/events.js';

interface IngredientItem {
  index: number;
  ingredient: RecipeIngredient;
  title: string | null | undefined;
  text: string;
}

@defineOnce('mealie-shopping-list-dialog')
export class MealieShoppingListDialog extends MealieBaseDialog {
  @property({ attribute: false }) recipe: RecipeLike | null = null;
  @property() defaultShoppingListId: string | null = null;

  @state() private _step: 1 | 2 = 1;
  @state() private _quantity = 1;
  @state() private _loadingIngredients = false;
  @state() private _ingredients: RecipeIngredient[] | null = null;
  @state() private _deselected: ReadonlySet<number> = new Set();
  @state() private _ingredientsError: string | null = null;
  private readonly _shoppingLists = new ShoppingListsController(this);

  private get _shoppingListId(): string {
    return this._shoppingLists.selectedId;
  }

  private get _shoppingEntityId(): string {
    return this._shoppingLists.selected?.entity_id ?? '';
  }

  protected onOpen(): void {
    this._step = 1;
    this._quantity = 1;
    this._ingredients = null;
    this._deselected = new Set();
    this._ingredientsError = null;
    void this._shoppingLists.load(this.hass, this.configEntryId, this.defaultShoppingListId);
  }

  private async _resolveIngredients(): Promise<RecipeIngredient[]> {
    if (this.recipe?.ingredients?.length) return this.recipe.ingredients;

    const slug = this.recipe?.slug ?? this.recipe?.recipe_id;
    if (!slug) return [];

    const fullRecipe = await getRecipe(this.hass, slug, this.configEntryId ?? undefined);
    return fullRecipe?.ingredients ?? [];
  }

  private async _handleNext(): Promise<void> {
    if (this._loadingIngredients) return;
    this._step = 2;
    this._ingredientsError = null;
    if (this._ingredients) return;
    this._loadingIngredients = true;
    try {
      this._ingredients = expandSubRecipes(await this._resolveIngredients());
    } catch (err) {
      this._ingredientsError = this.localizeError(err);
    } finally {
      this._loadingIngredients = false;
    }
  }

  private get _language(): string {
    return this.hass?.locale?.language ?? 'en';
  }

  private _ingredientItems(): IngredientItem[] {
    return (this._ingredients ?? []).map((ingredient, index) => ({
      index,
      ingredient,
      title: ingredient.title,
      text: formatIngredientText(ingredient, this._quantity, true, this._language).trim(),
    }));
  }

  private _selectableItems(): IngredientItem[] {
    return this._ingredientItems().filter((item) => !!item.text);
  }

  private _isSelected({ index }: IngredientItem): boolean {
    return !this._deselected.has(index);
  }

  private _toggleIngredient(index: number): void {
    const next = new Set(this._deselected);
    if (!next.delete(index)) next.add(index);
    this._deselected = next;
  }

  private _toggleAll(): void {
    const items = this._selectableItems();
    this._deselected = items.every((item) => this._isSelected(item)) ? new Set(items.map((item) => item.index)) : new Set();
  }

  private get _canSelectIngredients(): boolean {
    return !!this._shoppingEntityId;
  }

  private get _canAddWholeRecipe(): boolean {
    return isFeatureSupported(this.hass, 'add_whole_recipe');
  }

  private _addWholeRecipe(recipeId: string): Promise<void> {
    return addRecipeToShoppingList(this.hass, {
      configEntryId: this.configEntryId ?? undefined,
      shoppingListId: this._shoppingListId,
      recipeId,
      quantity: this._quantity,
    });
  }

  private async _addIngredients(items: readonly IngredientItem[]): Promise<void> {
    const entityId = this._shoppingEntityId;
    const options = { scale: this._quantity, language: this._language };
    for (const { ingredient, index } of items) {
      await addIngredient(this.hass, entityId, ingredient, options);
      this._deselected = new Set(this._deselected).add(index);
    }
  }

  private readonly _handleAdd = () => {
    const recipeId = this.recipe?.recipe_id;
    if (!recipeId || !this._shoppingListId || !this.hass) return;

    const items = this._selectableItems();
    const selected = items.filter((item) => this._isSelected(item));
    const wholeRecipe = this._canAddWholeRecipe && selected.length === items.length;

    void this.submit({
      run: () => (wholeRecipe || !this._canSelectIngredients ? this._addWholeRecipe(recipeId) : this._addIngredients(selected)),
      success: 'dialog.recipe_added_to_shopping_list',
      errorKey: 'error.error_loading',
      signal: SHOPPING_LIST_UPDATED,
      signalOnFailure: true,
    });
  };

  private get _hasSomethingToAdd(): boolean {
    const items = this._selectableItems();
    return items.length ? items.some((item) => this._isSelected(item)) : this._canAddWholeRecipe;
  }

  protected render(): TemplateResult | typeof nothing {
    if (!this.open || !this.recipe) return nothing;

    const isFinalStep = this._step === 2 || !this._canSelectIngredients;

    const canSubmit =
      this._step === 1
        ? !!this._shoppingListId &&
          !this._shoppingLists.loading &&
          !this._loadingIngredients &&
          (!isFinalStep || (!!this.recipe.recipe_id && !this._submitting))
        : !!this.recipe.recipe_id &&
          !this._submitting &&
          !this._loadingIngredients &&
          !this._ingredientsError &&
          this._hasSomethingToAdd;

    return html`
      <ha-dialog .open=${this.open} width="small" .hass=${this.hass} @closed=${this._close}>
        <span slot="headerTitle">${this.recipe.name}</span>
        <span slot="headerSubtitle">${this.localize('dialog.add_to_shopping_list')}</span>

        <div class="dialog-body">${this._step === 1 ? this._renderStep1() : this._renderStep2()}</div>

        <ha-dialog-footer slot="footer">
          ${this._step === 2
            ? html`
                <ha-button
                  slot="secondaryAction"
                  size="s"
                  variant="danger"
                  appearance="accent"
                  @click=${() => {
                    this._step = 1;
                  }}
                >
                  ${this.localize('dialog.back')}
                </ha-button>
              `
            : nothing}
          <ha-button
            slot="primaryAction"
            size="s"
            variant="brand"
            appearance="accent"
            @click=${isFinalStep ? this._handleAdd : () => void this._handleNext()}
            ?disabled=${!canSubmit}
          >
            ${isFinalStep ? (this._submitting ? '...' : this.localize('dialog.add')) : this.localize('dialog.next')}
          </ha-button>
        </ha-dialog-footer>
      </ha-dialog>
    `;
  }

  private _renderStep1(): TemplateResult {
    const selector = this.renderShoppingListSelector(this._shoppingLists);
    if (!this._shoppingLists.lists.length) return selector;

    return html`
      ${selector}

      <ha-selector
        .hass=${this.hass}
        .selector=${{ number: { min: 0.25, max: 10, step: 0.25, mode: 'slider' } }}
        .value=${this._quantity}
        .label=${this.localize('dialog.shopping_list_quantity')}
        .required=${false}
        @value-changed=${(e: ValueChangedEvent<number>) => {
          this._quantity = e.detail.value;
        }}
      ></ha-selector>
    `;
  }

  private _renderStep2(): TemplateResult {
    if (this._loadingIngredients) return this.renderLoadingIndicator();
    if (this._ingredientsError) return html`<ha-alert alert-type="error">${this._ingredientsError}</ha-alert>`;

    const items = this._ingredientItems();
    const selectable = items.filter((item) => !!item.text);
    if (!selectable.length) {
      return html`<ha-alert alert-type="info">${this.localize('dialog.no_ingredients')}</ha-alert>`;
    }

    const allSelected = selectable.every((item) => this._isSelected(item));

    return html`
      <div class="ingredient-list-header">
        <span class="ingredient-list-title">${this.localize('dialog.ingredients')}</span>
        <ha-checkbox .checked=${allSelected} @change=${this._toggleAll}>${this.localize('dialog.select_all')}</ha-checkbox>
      </div>
      <div class="ingredient-list">
        ${items.map(
          (item) =>
            html`${renderIngredientSectionTitle(item.title)}${item.text
              ? renderCheckableIngredient(item.text, this._isSelected(item), () => this._toggleIngredient(item.index))
              : nothing}`
        )}
      </div>
    `;
  }
}
