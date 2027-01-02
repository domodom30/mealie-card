import type { HomeAssistant } from '../types';
import { fireEvent } from './fire-event.js';
import { html, LitElement, nothing, TemplateResult } from 'lit';
import { state } from 'lit/decorators.js';
import { keyed } from 'lit/directives/keyed.js';
import type { BaseMealieCardConfig, DisplayOptions, DropdownSelectEvent, RecipeLike, TimeRow } from '../types';
import { RECIPE_RATED, FAVORITE_SAVED, FAVORITE_TOGGLED, emitMealieEvent } from './events.js';
import { formatRecipeTime, formatRecipeYield, recipeYieldCount, type RecipeTimeKind } from './format.js';
import { labelKinds, recipeLabels } from './recipe-labels.js';
import { rateRecipe, addRecipeFavorite, removeRecipeFavorite } from './mealie-api.js';
import { isFeatureSupported } from './mealie-capabilities.js';
import { buildRecipeWebUrl, imageBaseUrls, isImageSource, openRecipeInBrowser } from './mealie-url.js';
import type { MealieFeature } from './mealie-capabilities.js';
import { buildRecipeImageUrls, resolveImageSrc, ImageVariant } from './image-proxy';
import { LocalizableMixin } from './localize-mixin';
import type { Constructor } from './mixin-types.js';
import { hasPressHandler, recipePress, type RecipePressHandlers } from './recipe-press.js';
import '../components/star-rating';

function onRecipeImageLoad(e: Event): void {
  (e.currentTarget as HTMLImageElement).parentElement?.classList.remove('image-loading');
}

function onRecipeImageError(e: Event): void {
  const container = (e.currentTarget as HTMLImageElement).parentElement;
  if (container) {
    container.classList.remove('image-loading');
    container.classList.add('image-error');
  }
}

function isImageInferredFromId(recipe: RecipeLike): boolean {
  return !recipe.image;
}

function nextImageSourceOnError(sources: readonly string[], onExhausted: (e: Event) => void): (e: Event) => void {
  return (e: Event) => {
    const img = e.currentTarget as HTMLImageElement;
    const next = sources[sources.indexOf(img.getAttribute('src') ?? '') + 1];
    if (next) img.src = next;
    else onExhausted(e);
  };
}

export interface CardAction {
  labelKey: string;
  icon: string;
  variant?: 'danger';
  onClick: () => void;
}

export interface DetailsSectionOptions {
  headerActions: TemplateResult | typeof nothing;
  sectionClass: string;
  collapsible: boolean;
  open: boolean;
  onToggle: () => void;
}

export interface RecipeImageAppearance {
  variant?: ImageVariant;
  containerClass: string;
  imgClass: string;
}

const CARD_IMAGE_APPEARANCE: RecipeImageAppearance = {
  variant: 'min',
  containerClass: 'recipe-card-image',
  imgClass: 'recipe-image',
};

export const DIALOG_IMAGE_APPEARANCE: RecipeImageAppearance = {
  variant: 'original',
  containerClass: 'detail-image',
  imgClass: 'detail-image-img',
};

export function renderRecipeImageTemplate(
  hass: HomeAssistant,
  recipe: RecipeLike,
  opts: RecipeImageAppearance & {
    urls: readonly string[];
    onImageMissing?: () => void;
  }
): TemplateResult | typeof nothing {
  const sources = [
    ...new Set(
      buildRecipeImageUrls(recipe, opts.urls, opts.variant ?? 'min')
        .map((url) => resolveImageSrc(hass, url))
        .filter(isImageSource)
    ),
  ];
  if (!sources.length) return nothing;

  const onExhausted = isImageInferredFromId(recipe) && opts.onImageMissing ? opts.onImageMissing : onRecipeImageError;

  return html`${keyed(
    sources.join('|'),
    html`
      <div class="${opts.containerClass} image-loading">
        <img
          src=${sources[0]}
          alt=${recipe.name ?? recipe.title ?? ''}
          class="${opts.imgClass}"
          loading="lazy"
          decoding="async"
          @load=${onRecipeImageLoad}
          @error=${nextImageSourceOnError(sources, onExhausted)}
        />
      </div>
    `
  )}`;
}

export const RecipeRenderMixin = <T extends Constructor<LitElement>>(superClass: T) => {
  class RecipeRenderElement extends LocalizableMixin(superClass) {
    @state() protected error: string | null = null;
    @state() protected _loading = false;
    @state() protected _initialized = false;
    @state() protected _ratings: Map<string, number> = new Map();
    @state() protected _updatingRatings: Set<string> = new Set();
    @state() protected _favorites: Map<string, boolean> = new Map();
    @state() protected _updatingFavorites: Set<string> = new Set();
    @state() protected _missingImages: Set<string> = new Set();

    protected supports(feature: MealieFeature): boolean {
      return isFeatureSupported(this.hass, feature);
    }

    protected get baseConfig(): Partial<BaseMealieCardConfig> {
      return (this as { config?: Partial<BaseMealieCardConfig> }).config ?? {};
    }

    protected recipeWebUrl(recipe: RecipeLike | null): string | null {
      return buildRecipeWebUrl(this.baseConfig.url, recipe?.slug, this.baseConfig.mealie_group_slug);
    }

    protected openRecipe(recipe: RecipeLike): boolean {
      if (this.baseConfig.recipe_view !== 'browser') return true;

      const url = this.recipeWebUrl(recipe);
      if (!url) return true;

      openRecipeInBrowser(url);
      return false;
    }

    protected handleError(err: unknown): void {
      this.error = this.localizeError(err);
    }

    private _markImageMissing(key: string): void {
      if (this._missingImages.has(key)) return;
      this._missingImages = new Set(this._missingImages).add(key);
    }

    protected renderRecipeImage(
      recipe: RecipeLike,
      showImage: boolean,
      appearance: RecipeImageAppearance = CARD_IMAGE_APPEARANCE
    ): TemplateResult | typeof nothing {
      if (!showImage) return nothing;

      const key = recipe.slug ?? recipe.recipe_id;
      if (key && this._missingImages.has(key)) return nothing;

      return renderRecipeImageTemplate(this.hass, recipe, {
        ...appearance,
        urls: imageBaseUrls(this.baseConfig),
        onImageMissing: key ? () => this._markImageMissing(key) : undefined,
      });
    }

    protected renderActionsMenu(actions: CardAction[], labelKey: string): TemplateResult | typeof nothing {
      if (!actions.length) return nothing;
      return html`
        <ha-dropdown @wa-select=${(ev: DropdownSelectEvent) => actions[Number(ev.detail.item.value)]?.onClick()}>
          <ha-icon-button class="plain-icon-button" slot="trigger" .label=${this.localize(labelKey)}>
            <ha-icon icon="mdi:dots-vertical"></ha-icon>
          </ha-icon-button>
          ${actions.map(
            (action, index) => html`
              <ha-dropdown-item variant=${action.variant ?? nothing} value=${index}>
                <ha-icon slot="icon" icon=${action.icon}></ha-icon>
                ${this.localize(action.labelKey)}
              </ha-dropdown-item>
            `
          )}
        </ha-dropdown>
      `;
    }

    protected renderCardButtons(actions: CardAction[]): TemplateResult | typeof nothing {
      if (!actions.length) return nothing;
      return html`<div class="card-buttons">${this.renderActionsMenu(actions, 'cards.recipe_actions')}</div>`;
    }

    protected renderPressSurface(label: string | null | undefined, press: RecipePressHandlers): TemplateResult | typeof nothing {
      if (!hasPressHandler(press)) return nothing;
      const onTap = press.onTap;
      return html`
        <div
          class="recipe-press-surface"
          role=${onTap ? 'button' : nothing}
          tabindex=${onTap ? '0' : nothing}
          aria-label=${onTap ? (label ?? nothing) : nothing}
          ${recipePress(press)}
        >
          <ha-ripple></ha-ripple>
        </div>
      `;
    }

    protected renderRecipeMedia(recipe: RecipeLike, showImage: boolean, actions: CardAction[]): TemplateResult {
      return html`${this.renderRecipeImage(recipe, showImage)}${this.renderCardButtons(actions)}`;
    }

    protected renderRecipeName(recipe: RecipeLike): TemplateResult {
      return html`<h4 class="recipe-name">${recipe.name ?? recipe.title}</h4>`;
    }

    protected renderRecipeDescription(description: string, showDescription: boolean): TemplateResult | typeof nothing {
      return showDescription && description ? html`<div class="recipe-description">${description}</div>` : nothing;
    }

    protected buildTimeRows(recipe: RecipeLike, showPrepTime = true, showPerformTime = true, showTotalTime = true): TimeRow[] {
      const lang = this.hass?.locale?.language;
      const rows: { kind: RecipeTimeKind; show: boolean; icon: string; labelKey: string }[] = [
        { kind: 'prep', show: showPrepTime, icon: 'mdi:knife', labelKey: 'dialog.prep_time' },
        { kind: 'perform', show: showPerformTime, icon: 'mdi:pot-steam', labelKey: 'dialog.cooking_time' },
        { kind: 'total', show: showTotalTime, icon: 'mdi:clock-time-three-outline', labelKey: 'dialog.total_time' },
      ];
      return rows.flatMap(({ kind, show, icon, labelKey }) => {
        const value = show ? formatRecipeTime(recipe, kind, lang) : '';
        return value ? [{ icon, label: this.localize(labelKey), value }] : [];
      });
    }

    protected renderTimeRows(rows: TimeRow[]): TemplateResult {
      return html`${rows.map(
        (t) => html`
          <div class="time-row">
            <ha-icon class="time-row-icon" icon=${t.icon}></ha-icon>
            <span class="time-row-label">${t.label}</span>
            <span class="time-row-value">${t.value}</span>
          </div>
        `
      )}`;
    }

    protected renderRecipeTimes(recipe: RecipeLike, showPrepTime: boolean, showPerformTime: boolean, showTotalTime: boolean): TemplateResult | typeof nothing {
      const timeRows = this.buildTimeRows(recipe, showPrepTime, showPerformTime, showTotalTime);
      if (!timeRows.length) return nothing;
      return html`<div class="recipe-times">${this.renderTimeRows(timeRows)}</div>`;
    }

    protected async _setRating(slug: string, rating: number, configEntryId?: string): Promise<void> {
      if (!slug || !this.hass) return;
      if (this._updatingRatings.has(slug)) return;
      const previous = this._ratings.get(slug) ?? 0;

      this._ratings = new Map(this._ratings).set(slug, rating);
      this._updatingRatings = new Set(this._updatingRatings).add(slug);

      try {
        await rateRecipe(this.hass, slug, rating, configEntryId);
        emitMealieEvent(RECIPE_RATED, { slug, rating });
      } catch {
        this._ratings = new Map(this._ratings).set(slug, previous);
        fireEvent(this, 'hass-notification', { message: this.localize('error.error_loading') });
      } finally {
        const done = new Set(this._updatingRatings);
        done.delete(slug);
        this._updatingRatings = done;
      }
    }

    protected async _toggleFavorite(slug: string, configEntryId?: string | null): Promise<void> {
      if (!slug || !this.hass) return;
      if (this._updatingFavorites.has(slug)) return;
      const current = this._favorites.get(slug) ?? false;
      const newFav = !current;

      this._favorites = new Map(this._favorites).set(slug, newFav);
      this._updatingFavorites = new Set(this._updatingFavorites).add(slug);
      emitMealieEvent(FAVORITE_TOGGLED, { slug, favorite: newFav });

      try {
        await (newFav ? addRecipeFavorite(this.hass, slug, configEntryId ?? undefined) : removeRecipeFavorite(this.hass, slug, configEntryId ?? undefined));
        emitMealieEvent(FAVORITE_SAVED, { slug, favorite: newFav });
      } catch {
        this._favorites = new Map(this._favorites).set(slug, current);
        emitMealieEvent(FAVORITE_TOGGLED, { slug, favorite: current });
        fireEvent(this, 'hass-notification', { message: this.localize('error.error_loading') });
      } finally {
        const done = new Set(this._updatingFavorites);
        done.delete(slug);
        this._updatingFavorites = done;
      }
    }

    protected renderFavoriteButton(recipe: RecipeLike, showFavorite: boolean, configEntryId?: string | null): TemplateResult | typeof nothing {
      if (!showFavorite || !this.supports('favorites')) return nothing;
      const slug = recipe?.slug;
      if (!slug) return nothing;
      const isFav = this._favorites.get(slug) ?? false;
      return html`
        <ha-icon-button
          class="favorite-button"
          .label=${isFav ? this.localize('dialog.remove_favorite') : this.localize('dialog.add_favorite')}
          .disabled=${this._updatingFavorites.has(slug)}
          @click=${(e: Event) => {
            e.stopPropagation();
            void this._toggleFavorite(slug, configEntryId);
          }}
        >
          <ha-icon icon=${isFav ? 'mdi:heart' : 'mdi:heart-outline'}></ha-icon>
        </ha-icon-button>
      `;
    }

    private get _ratingLanguage(): string {
      return this.hass?.locale?.language ?? 'en';
    }

    protected _renderInteractiveRating(recipe: RecipeLike | null, showRating: boolean, configEntryId?: string | null): TemplateResult | typeof nothing {
      if (!showRating) return nothing;
      const slug = recipe?.slug;
      if (!slug || !this.supports('interactive_rating')) return this.renderStarRating(recipe?.rating ?? undefined, showRating);

      const updating = this._updatingRatings.has(slug);
      const current = updating ? (this._ratings.get(slug) ?? recipe?.rating ?? 0) : (recipe?.rating ?? 0);

      return html`
        <mealie-star-rating
          interactive
          .language=${this._ratingLanguage}
          .rating=${current}
          ?updating=${updating}
          @rate-selected=${(e: CustomEvent<{ rating: number }>) => void this._setRating(slug, e.detail.rating, configEntryId ?? undefined)}
        ></mealie-star-rating>
      `;
    }

    protected renderStarRating(rating: number | undefined, showRating: boolean): TemplateResult | typeof nothing {
      return showRating ? html`<mealie-star-rating .language=${this._ratingLanguage} .rating=${rating ?? 0}></mealie-star-rating>` : nothing;
    }

    protected renderServings(recipe: RecipeLike, showServings: boolean): TemplateResult | typeof nothing {
      if (!showServings) return nothing;
      const servings = recipe.recipe_servings;
      const yieldText = formatRecipeYield(recipe);
      if (!servings && !yieldText) return nothing;
      const sameAsServings = !!servings && !!yieldText && recipeYieldCount(recipe) === servings;
      return html`
        ${servings && !sameAsServings
          ? html`<span class="servings-badge" title=${this.localize('dialog.servings')}>
              <ha-icon icon="mdi:circle-slice-1"></ha-icon>
              <span class="servings-value">${servings}</span>
            </span>`
          : nothing}
        ${yieldText
          ? html`<span class="servings-badge" title=${this.localize('dialog.recipe_yield')}>
              <ha-icon icon="mdi:basket-outline"></ha-icon>
              <span class="servings-value">${yieldText}</span>
            </span>`
          : nothing}
      `;
    }

    protected renderRecipeTags(recipe: RecipeLike, options: Pick<DisplayOptions, 'show_categories' | 'show_tags'>): TemplateResult | typeof nothing {
      const kinds = labelKinds(options.show_categories, options.show_tags);
      if (!kinds.size) return nothing;
      const labels = recipeLabels(recipe).filter((label) => kinds.has(label.kind));
      if (!labels.length) return nothing;
      return html`<div class="recipe-tags">
        ${labels.map((label) => html`<span class="recipe-tag ${label.kind}">${label.name}</span>`)}
      </div>`;
    }

    protected renderDetailsSection(icon: string, label: string, content: TemplateResult, options: DetailsSectionOptions): TemplateResult {
      const { headerActions, sectionClass, collapsible, open, onToggle } = options;
      const title = html`<ha-icon icon=${icon}></ha-icon>${label}`;
      return html`
        <section class="recipe-section ${sectionClass}">
          <div class="recipe-section-header">
            <h3 class="recipe-section-title">
              ${collapsible
                ? html`<button type="button" class="recipe-section-toggle" aria-expanded=${open ? 'true' : 'false'} @click=${onToggle}>
                    ${title}<ha-icon class="recipe-section-chevron" icon=${open ? 'mdi:chevron-up' : 'mdi:chevron-down'}></ha-icon>
                  </button>`
                : title}
            </h3>
            ${open ? headerActions : nothing}
          </div>
          ${open ? html`<div class="recipe-section-content">${content}</div>` : nothing}
        </section>
      `;
    }
  }
  return RecipeRenderElement;
};
