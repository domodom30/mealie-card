import { css, html, LitElement, TemplateResult } from 'lit';
import { property, state } from 'lit/decorators.js';
import { defineOnce } from '../utils/define-once.js';
import { localizeForLang } from '../utils/translate.js';

const LAST_STAR = 5;

function starAfterKey(key: string, star: number): number | undefined {
  switch (key) {
    case 'ArrowRight':
    case 'ArrowDown':
      return star === LAST_STAR ? 1 : star + 1;
    case 'ArrowLeft':
    case 'ArrowUp':
      return star === 1 ? LAST_STAR : star - 1;
    case 'Home':
      return 1;
    case 'End':
      return LAST_STAR;
    default:
      return undefined;
  }
}

@defineOnce('mealie-star-rating')
export class MealieStarRating extends LitElement {
  @property({ type: Number }) rating = 0;
  @property({ type: Boolean }) interactive = false;
  @property({ type: Boolean }) updating = false;
  @property() language = 'en';

  @state() private _hovered = 0;
  @state() private _focused = 0;

  static readonly styles = css`
    .star-rating {
      display: inline-flex;
      align-items: center;
      align-self: center;
      gap: 2px;
    }

    .star-rating ha-icon {
      --mdc-icon-size: 16px;
      color: var(--warning-color);
    }

    .interactive-rating ha-icon {
      --mdc-icon-size: 20px;
      display: block;
      transition: transform var(--ha-animation-duration-instant, 75ms);
    }

    .interactive-rating {
      gap: 0;
      margin: -2px;
    }

    .interactive-rating button {
      display: block;
      box-sizing: border-box;
      width: 24px;
      height: 24px;
      padding: 2px;
      border: none;
      border-radius: var(--ha-border-radius-sm, 4px);
      background: none;
      cursor: pointer;
      -webkit-tap-highlight-color: transparent;
    }

    .interactive-rating button:focus-visible {
      outline: 2px solid var(--primary-color);
      outline-offset: -1px;
    }

    .interactive-rating.updating button {
      cursor: wait;
    }

    .interactive-rating ha-icon:hover {
      transform: scale(1.2);
    }
  `;
  private static readonly STARS = [1, 2, 3, 4, 5];

  private _emit(rating: number): void {
    if (this.updating) return;
    this.dispatchEvent(new CustomEvent('rate-selected', { detail: { rating }, bubbles: false, composed: false }));
  }

  private _ratingLabel(rating: number): string {
    return localizeForLang(this.language, 'dialog.rating_value', '{rating}', rating.toLocaleString(this.language));
  }

  private readonly _onKeyDown = (event: KeyboardEvent): void => {
    const star = starAfterKey(event.key, this._focused);
    if (!this._focused || !star) return;
    event.preventDefault();
    this.renderRoot.querySelectorAll<HTMLButtonElement>('button')[star - 1]?.focus();
  };

  protected render(): TemplateResult {
    return this.interactive ? this._renderInteractive() : this._renderReadonly();
  }

  private _renderReadonly(): TemplateResult {
    const rating = this.rating;

    return html`
      <span class="star-rating" role="img" aria-label=${rating ? this._ratingLabel(rating) : localizeForLang(this.language, 'dialog.not_rated')}>
        ${MealieStarRating.STARS.map((star) => {
          const icon = rating >= star ? 'mdi:star' : rating >= star - 0.5 ? 'mdi:star-half-full' : 'mdi:star-outline';

          return html`<ha-icon icon=${icon}></ha-icon>`;
        })}
      </span>
    `;
  }

  private _renderInteractive(): TemplateResult {
    const selected = Math.floor(this.rating);
    const display = this._hovered || this.rating;
    const tabStop = this._focused || selected || 1;
    return html`
      <span
        class="star-rating interactive-rating ${this.updating ? 'updating' : ''}"
        role="radiogroup"
        aria-label=${localizeForLang(this.language, 'editor.sort_rating')}
        aria-busy=${this.updating ? 'true' : 'false'}
        @keydown=${this._onKeyDown}
        @focusout=${() => {
          this._focused = 0;
        }}
        @mouseleave=${() => {
          this._hovered = 0;
        }}
      >
        ${MealieStarRating.STARS.map(
          (star) => html`
            <button
              type="button"
              role="radio"
              aria-checked=${star === selected ? 'true' : 'false'}
              aria-label=${this._ratingLabel(star)}
              tabindex=${star === tabStop ? 0 : -1}
              @focus=${() => {
                this._focused = star;
              }}
              @mouseenter=${() => {
                this._hovered = star;
              }}
              @click=${() => this._emit(star)}
            >
              <ha-icon icon=${display >= star ? 'mdi:star' : 'mdi:star-outline'}></ha-icon>
            </button>
          `
        )}
      </span>
    `;
  }
}
