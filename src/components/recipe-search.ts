import { css, html, LitElement, nothing, TemplateResult } from 'lit';
import { property } from 'lit/decorators.js';
import { defineOnce } from '../utils/define-once.js';

const SEARCH_FIELD = 'ha-input-search';

@defineOnce('mealie-recipe-search')
export class MealieRecipeSearch extends LitElement {
  @property() value = '';
  @property() placeholder = '';

  static readonly styles = css`
    ha-input-search {
      display: block;
      width: 100%;
      --ha-input-search-height: 40px;
      --card-background-color: transparent;
    }

    ha-textfield {
      width: 100%;
      --input-fill-color: transparent;
    }
  `;

  connectedCallback(): void {
    super.connectedCallback();
    if (!customElements.get(SEARCH_FIELD)) void customElements.whenDefined(SEARCH_FIELD).then(() => this.requestUpdate());
  }

  private _emit(value: string): void {
    this.value = value;
    this.dispatchEvent(new CustomEvent('search-changed', { detail: { value }, bubbles: false, composed: false }));
  }

  private _onInput(e: Event): void {
    this._emit((e.target as HTMLInputElement).value);
  }

  private _clear(): void {
    this._emit('');
  }

  protected render(): TemplateResult {
    return customElements.get(SEARCH_FIELD) ? this._renderInputSearch() : this._renderTextfield();
  }

  private _renderInputSearch(): TemplateResult {
    return html` <ha-input-search appearance="outlined" .value=${this.value} .placeholder=${this.placeholder} @input=${this._onInput}></ha-input-search> `;
  }

  private _renderTextfield(): TemplateResult {
    return html`
      <ha-textfield icon .iconTrailing=${!!this.value} .value=${this.value} .placeholder=${this.placeholder} @input=${this._onInput}>
        <ha-icon slot="leadingIcon" icon="mdi:magnify"></ha-icon>
        ${this.value
          ? html`
              <ha-icon-button slot="trailingIcon" .label=${this.placeholder} @click=${this._clear}>
                <ha-icon icon="mdi:close"></ha-icon>
              </ha-icon-button>
            `
          : nothing}
      </ha-textfield>
    `;
  }
}
