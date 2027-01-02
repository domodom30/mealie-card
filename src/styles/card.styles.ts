import { css } from 'lit';

export const cardStyles = css`
  .days-wrapper {
    container-type: inline-size;
    transition: opacity var(--ha-animation-duration-fast, 150ms) ease-in-out;
  }

  ha-icon-button {
    --ha-icon-button-size: 35px;
    --mdc-icon-button-size: 35px;
    --mdc-icon-size: 20px;
    color: var(--primary-color);
    border-radius: var(--ha-border-radius-circle, 50%);
  }

  ha-icon-button.plain-icon-button {
    color: var(--primary-text-color);
    background: none;
  }

  .days-vertical {
    display: flex;
    flex-direction: column;
    gap: var(--ha-space-3, 12px);
  }

  .days-horizontal {
    display: grid;
    grid-template-columns: repeat(var(--mealie-day-columns, 2), minmax(0, 1fr));
    gap: var(--ha-space-3, 12px);
    align-items: start;
  }

  @container (max-width: 420px) {
    .days-horizontal {
      grid-template-columns: minmax(0, 1fr);
    }
  }

  .day-section {
    display: flex;
    flex-direction: column;
    container-type: inline-size;
  }

  .card-content {
    display: grid;
    padding: var(--ha-space-2, 8px);
    gap: var(--ha-space-2, 8px);
  }

  .card-header-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin: var(--ha-space-3, 12px);
    gap: var(--ha-space-2, 8px);
  }

  .header-actions {
    display: flex;
    align-items: center;
    gap: var(--ha-space-1, 4px);
  }

  .date-label {
    text-transform: uppercase;
    font-weight: var(--ha-font-weight-bold, 700);
    text-align: center;
    padding: var(--ha-space-2, 8px) var(--ha-space-3, 12px);
    color: var(--primary-text-color);
    box-shadow: var(--ha-box-shadow-s);
  }

  .favorite-button {
    background: none;
    color: var(--error-color);
  }

  .recipes-wrapper {
    container-type: inline-size;
    transition: opacity var(--ha-animation-duration-fast, 150ms) ease-in-out;
  }

  .days-wrapper[aria-busy='true'],
  .recipes-wrapper[aria-busy='true'],
  .recipe-picker[aria-busy='true'] {
    opacity: 0.6;
  }

  .recipe-picker {
    max-height: 320px;
    overflow-y: auto;
    transition: opacity var(--ha-animation-duration-fast, 150ms) ease-in-out;
  }

  .recipe-options-list {
    display: flex;
    flex-direction: column;
    gap: var(--ha-space-1, 4px);
  }

  .recipe-options-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(110px, 1fr));
    gap: var(--ha-space-2, 8px);
  }

  .recipe-option {
    display: flex;
    align-items: center;
    gap: var(--ha-space-2, 8px);
    padding: var(--ha-space-1, 4px);
    font: inherit;
    font-size: var(--ha-font-size-m, 14px);
    color: var(--primary-text-color);
    text-align: start;
    background: none;
    border: 1px solid var(--divider-color);
    border-radius: var(--ha-border-radius-md, 8px);
    cursor: pointer;
  }

  .recipe-option:hover {
    background: var(--secondary-background-color);
  }

  .recipe-option.selected {
    border-color: var(--primary-color);
    background: color-mix(in srgb, var(--primary-color) 12%, transparent);
  }

  .recipe-option:focus-visible {
    outline: 2px solid var(--primary-color);
    outline-offset: 1px;
  }

  .recipe-options-grid .recipe-option {
    flex-direction: column;
    align-items: stretch;
    gap: var(--ha-space-1, 4px);
    text-align: center;
  }

  .recipe-thumb {
    position: relative;
    flex-shrink: 0;
    width: 48px;
    height: 48px;
    overflow: hidden;
    border-radius: var(--ha-border-radius-sm, 4px);
    background: var(--secondary-background-color);
  }

  .recipe-options-grid .recipe-thumb {
    width: 100%;
    height: auto;
    aspect-ratio: 4 / 3;
  }

  .recipe-thumb-img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  .recipe-option-name {
    overflow-wrap: anywhere;
  }

  .recipes-container {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(min(160px, 100%), 1fr));
    gap: var(--ha-space-2, 8px);
    padding: var(--ha-space-1, 4px);
  }

  @container (min-width: 420px) {
    .recipes-container {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
  }

  @container (min-width: 500px) {
    .recipes-container {
      grid-template-columns: repeat(3, minmax(0, 1fr));
    }
  }

  @container (min-width: 660px) {
    .recipes-container {
      grid-template-columns: repeat(4, minmax(0, 1fr));
    }
  }

  @container (min-width: 820px) {
    .recipes-container {
      grid-template-columns: repeat(5, minmax(0, 1fr));
    }
  }

  @container (min-width: 1100px) {
    .recipes-container {
      grid-template-columns: repeat(6, minmax(0, 1fr));
    }
  }

  .recipes-horizontal {
    display: grid;
    grid-template-columns: repeat(var(--mealie-recipe-columns, 2), minmax(0, 1fr));
    gap: var(--ha-space-2, 8px);
    padding: var(--ha-space-1, 4px);
  }

  @container (max-width: 380px) {
    .recipes-horizontal {
      grid-template-columns: minmax(0, 1fr);
    }
  }

  @container (min-width: 381px) and (max-width: 570px) {
    .recipes-horizontal {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
  }

  .recipes-vertical {
    display: flex;
    flex-direction: column;
    gap: var(--ha-space-2, 8px);
    width: 100%;
  }

  .recipe-card {
    position: relative;
    border-radius: var(--ha-card-border-radius, var(--ha-border-radius-lg, 12px));
    display: flex;
    flex-direction: column;
    box-shadow: var(--ha-card-box-shadow, var(--bar-box-shadow));
    background: transparent;
    z-index: 0;
  }

  .recipe-press-surface {
    position: absolute;
    inset: 0;
    z-index: 1;
    border-radius: inherit;
    cursor: pointer;
    user-select: none;
    -webkit-user-select: none;
    -webkit-touch-callout: none;
    -webkit-tap-highlight-color: transparent;
    touch-action: manipulation;
  }

  .recipe-press-surface:focus-visible {
    outline: 2px solid var(--primary-color);
    outline-offset: 2px;
  }

  .recipe-card.pressable :is(.favorite-button, mealie-star-rating[interactive]) {
    position: relative;
    z-index: 2;
  }

  .recipe-card.pressable .recipe-type {
    pointer-events: none;
  }

  .recipe-card:not(:has(.recipe-card-image)) .recipe-card-body {
    padding-top: var(--ha-space-8, 32px);
  }

  .recipe-card:not(:has(.recipe-card-image)) .recipe-title {
    order: 1;
    padding: 0 var(--ha-space-10, 40px);
  }

  .recipe-card:not(:has(.recipe-card-image)) .recipe-meta,
  .recipe-card:not(:has(.recipe-card-image)) .recipe-description {
    order: 1;
  }

  .recipe-card:not(:has(.recipe-card-image)) .recipe-tags {
    order: 2;
  }

  .recipe-card:not(:has(.recipe-card-image)) .recipe-times {
    order: 3;
    padding: 0 var(--ha-space-4, 16px);
  }

  .recipe-card:not(:has(.recipe-card-image)) .recipe-name {
    margin-top: 0;
  }

  .recipe-card-body {
    display: flex;
    position: relative;
    flex-direction: column;
    padding: 0;
  }

  .recipe-card-image {
    position: relative;
    width: 100%;
    padding-top: 56.25%;
    height: 0;
    flex-shrink: 0;
    border-radius: var(--ha-card-border-radius, var(--ha-border-radius-lg, 12px)) var(--ha-card-border-radius, var(--ha-border-radius-lg, 12px)) 0 0;
    overflow: hidden;
    background: var(--secondary-background-color);
    z-index: 0;
  }

  .image-loading::after {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(90deg, transparent 0%, color-mix(in srgb, var(--primary-text-color) 8%, transparent) 50%, transparent 100%);
    animation: mealie-image-shimmer 1.2s ease-in-out infinite;
    z-index: 1;
  }

  @media (prefers-reduced-motion: reduce) {
    .image-loading::after {
      animation: none;
    }
  }

  .image-error {
    background: var(--secondary-background-color);
  }

  .image-error img {
    display: none;
  }

  .image-error::after {
    content: '';
    position: absolute;
    inset: 0;
    background-color: var(--secondary-text-color);
    mask: no-repeat center / 28%
      url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M21.9 21.9l-8.5-8.5L2.1 2.1.69 3.51 3 5.83V19a2 2 0 002 2h13.17l2.31 2.31zM5 18l3.5-4.5 2.5 3L12.17 15l3 3zm16-1.17V5a2 2 0 00-2-2H7.83z"/></svg>');
    opacity: 0.5;
    z-index: 1;
  }

  @keyframes mealie-image-shimmer {
    0% {
      transform: translateX(-100%);
    }
    100% {
      transform: translateX(100%);
    }
  }

  .recipe-image {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
    transition: transform var(--ha-animation-duration-normal, 250ms) ease;
    z-index: 0;
  }

  .recipe-type,
  .dialog-type {
    background: var(--primary-color);
    color: var(--text-primary-color);
    padding: 0 var(--ha-space-1, 4px);
    border-radius: var(--ha-border-radius-sm, 4px);
    font-size: var(--ha-font-size-s, 12px);
    font-weight: var(--ha-font-weight-bold, 700);
    text-transform: uppercase;
    display: inline-block;
  }

  .recipe-type {
    position: absolute;
    z-index: 2;
    top: var(--ha-space-2, 8px);
    left: var(--ha-space-2, 8px);
  }

  .recipe-name {
    margin: 3px var(--ha-space-3, 12px) 0;
    color: var(--primary-color);
    text-transform: uppercase;
    font-weight: var(--ha-font-weight-bold, 700);
  }

  .recipe-description {
    text-align: center;
    margin: var(--ha-space-3, 12px);
    font-size: var(--ha-font-size-m, 14px);
    color: var(--secondary-text-color);
    line-height: var(--ha-line-height-normal, 1.6);
  }

  .recipe-meta {
    display: flex;
    flex-direction: row;
    flex-wrap: wrap;
    align-items: center;
    justify-content: center;
    gap: var(--ha-space-2, 8px);
  }

  .recipe-title {
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
  }

  .servings-badge {
    display: flex;
    align-items: center;
    align-self: center;
  }

  .servings-badge ha-icon {
    --mdc-icon-size: 16px;
  }

  .servings-value {
    white-space: nowrap;
    font-size: var(--ha-font-size-s, 12px);
    font-weight: var(--ha-font-weight-medium, 500);
    margin-top: 2px;
    margin-left: 2px;
    color: var(--primary-text-color);
  }

  .card-buttons {
    position: absolute;
    top: var(--ha-space-1, 4px);
    right: var(--ha-space-1, 4px);
    z-index: 2;
    border-radius: var(--ha-border-radius-circle, 50%);
    background: color-mix(in srgb, var(--ha-color-fill-primary-loud-active, var(--primary-color)) 80%, transparent);
  }

  .card-toolbar {
    display: flex;
    align-items: center;
    gap: var(--ha-space-2, 8px);
    margin-bottom: var(--ha-space-2, 8px);
  }

  .card-toolbar mealie-recipe-search {
    flex: 1;
  }

  .time-row {
    display: flex;
    align-items: center;
    gap: var(--ha-space-2, 8px);
    padding: 2px 0;
    border-bottom: 1px solid var(--divider-color);
  }

  .time-row:last-child {
    border-bottom: none;
  }

  .time-row-icon {
    --mdc-icon-size: 18px;
    color: var(--primary-color);
    flex-shrink: 0;
  }

  .time-row-label {
    flex: 1 1 0%;
    font-size: var(--ha-font-size-m, 14px);
    color: var(--secondary-text-color);
  }

  .time-row-value {
    font-size: var(--ha-font-size-m, 14px);
    font-weight: var(--ha-font-weight-body, 400);
    color: var(--secondary-text-color);
  }

  .dialog-body {
    display: flex;
    flex-direction: column;
    gap: var(--ha-space-2, 8px);
  }

  .recipe-webview {
    max-height: 70vh;
    overflow: auto;
  }

  .recipe-webview ha-card {
    box-shadow: none;
    border: none;
    background: none;
  }

  .dialog-body-recipe {
    display: flex;
    align-items: center;
    gap: var(--ha-space-2, 8px);
  }

  .dialog-body ha-selector {
    width: 100%;
    max-width: 100%;
  }

  .recipe-times {
    padding: 0 var(--ha-space-3, 12px);
    margin: var(--ha-space-1, 4px) 0;
  }

  .details-title {
    color: var(--secondary-text-color);
  }

  .recipe-detail {
    container: recipe-detail / inline-size;
    width: 100%;
    max-width: var(--mealie-dialog-content-max-width, 1200px);
    margin: 0 auto;
    gap: var(--ha-space-4, 16px);
  }

  .recipe-hero {
    display: flex;
    flex-direction: column;
    gap: var(--ha-space-4, 16px);
  }

  .recipe-hero .detail-image {
    margin: 0 auto;
  }

  .recipe-hero-media {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: var(--ha-space-2, 8px);
    min-width: 0;
  }

  .recipe-zone {
    display: flex;
    flex-direction: column;
    align-items: stretch;
    gap: var(--ha-space-4, 16px);
    min-width: 0;
  }

  .recipe-hero-media .recipe-zone {
    width: 100%;
    gap: var(--ha-space-2, 8px);
  }

  .recipe-zone .recipe-description {
    margin: 0;
    text-align: start;
    white-space: pre-line;
  }

  .recipe-inline {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: center;
    gap: var(--ha-space-2, 8px);
  }

  .recipe-inline .recipe-tags {
    padding: 0;
  }

  .recipe-time-chips {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: var(--ha-space-2, 8px);
  }

  .recipe-time-chip {
    display: grid;
    grid-template-columns: auto auto;
    grid-template-areas: 'icon label' 'icon value';
    align-items: center;
    column-gap: var(--ha-space-2, 8px);
    padding: var(--ha-space-2, 8px) var(--ha-space-4, 16px);
    border-radius: var(--ha-border-radius-lg, 12px);
    background: var(--secondary-background-color);
  }

  .recipe-time-chip ha-icon {
    grid-area: icon;
    --mdc-icon-size: 20px;
    color: var(--primary-color);
  }

  .recipe-time-chip-label {
    grid-area: label;
    font-size: var(--ha-font-size-s, 12px);
    color: var(--secondary-text-color);
  }

  .recipe-time-chip-value {
    grid-area: value;
    font-size: var(--ha-font-size-m, 14px);
    font-weight: var(--ha-font-weight-medium, 500);
    color: var(--primary-text-color);
  }

  .recipe-detail-columns {
    display: flex;
    flex-direction: column;
    gap: var(--ha-space-6, 24px);
  }

  .recipe-column {
    min-width: 0;
  }

  .recipe-section {
    display: flex;
    flex-direction: column;
    gap: var(--ha-space-2, 8px);
    min-width: 0;
  }

  .recipe-section-header {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: var(--ha-space-2, 8px);
    padding-bottom: var(--ha-space-2, 8px);
    border-bottom: 1px solid var(--divider-color);
  }

  .recipe-section-title {
    display: flex;
    align-items: center;
    gap: var(--ha-space-2, 8px);
    margin: 0;
    font-size: var(--ha-font-size-l, 16px);
    font-weight: var(--ha-font-weight-bold, 700);
    color: var(--primary-text-color);
  }

  .recipe-section-title ha-icon {
    --mdc-icon-size: 20px;
    color: var(--primary-color);
  }

  .recipe-section-toggle {
    display: flex;
    align-items: center;
    gap: var(--ha-space-2, 8px);
    padding: 0;
    border: none;
    border-radius: var(--ha-border-radius-sm, 4px);
    background: none;
    color: inherit;
    font: inherit;
    cursor: pointer;
  }

  .recipe-section-toggle:focus-visible {
    outline: 2px solid var(--primary-color);
    outline-offset: 2px;
  }

  .recipe-section-title .recipe-section-chevron {
    color: var(--secondary-text-color);
  }

  .recipe-yield {
    display: inline-flex;
    gap: var(--ha-space-2, 8px);
  }

  .recipe-section-header .dialog-servings-control {
    padding: 0;
  }

  .recipe-section-content ul {
    margin: 0;
    padding-left: var(--ha-space-5, 20px);
    display: flex;
    flex-direction: column;
    gap: var(--ha-space-2, 8px);
  }

  .recipe-section-content li {
    font-size: var(--ha-font-size-m, 14px);
    color: var(--primary-text-color);
    line-height: var(--ha-line-height-normal, 1.6);
  }

  .recipe-ingredients-section .ingredient-shopping-bar {
    position: sticky;
    bottom: 0;
    padding-bottom: var(--ha-space-2, 8px);
    background: var(--ha-dialog-surface-background, var(--card-background-color, var(--primary-background-color)));
  }

  .recipe-steps {
    list-style: none;
    margin: 0;
    padding: 0;
    display: flex;
    flex-direction: column;
    gap: var(--ha-space-4, 16px);
  }

  .recipe-step {
    display: flex;
    align-items: flex-start;
    gap: var(--ha-space-3, 12px);
  }

  .recipe-step-number {
    flex-shrink: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    width: 28px;
    height: 28px;
    border-radius: var(--ha-border-radius-circle, 50%);
    background: var(--primary-color);
    color: var(--text-primary-color);
    font-size: var(--ha-font-size-s, 12px);
    font-weight: var(--ha-font-weight-bold, 700);
    font-variant-numeric: tabular-nums;
  }

  .recipe-step-body {
    display: flex;
    flex-direction: column;
    gap: var(--ha-space-1, 4px);
    min-width: 0;
    padding-top: 3px;
  }

  .recipe-step-title {
    font-size: var(--ha-font-size-m, 14px);
    color: var(--primary-text-color);
  }

  .recipe-step-text {
    margin: 0;
    font-size: var(--ha-font-size-m, 14px);
    line-height: var(--ha-line-height-normal, 1.6);
    color: var(--primary-text-color);
    white-space: pre-line;
  }

  .recipe-notes {
    display: flex;
    flex-direction: column;
    gap: var(--ha-space-2, 8px);
  }

  .recipe-note {
    padding: var(--ha-space-2, 8px) var(--ha-space-3, 12px);
    border-inline-start: 3px solid var(--primary-color);
    border-radius: var(--ha-border-radius-sm, 4px);
    background: var(--secondary-background-color);
    color: var(--primary-text-color);
    font-size: var(--ha-font-size-m, 14px);
    line-height: var(--ha-line-height-normal, 1.6);
  }

  .recipe-note-text {
    margin: 0;
    white-space: pre-line;
    overflow-wrap: anywhere;
  }

  .recipe-nutrition {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(min(220px, 100%), 1fr));
    column-gap: var(--ha-space-6, 24px);
    margin: 0;
  }

  .recipe-nutrient {
    display: flex;
    justify-content: space-between;
    gap: var(--ha-space-2, 8px);
    padding: var(--ha-space-1, 4px) 0;
    border-bottom: 1px solid var(--divider-color);
    font-size: var(--ha-font-size-m, 14px);
  }

  .recipe-nutrient dt {
    color: var(--secondary-text-color);
  }

  .recipe-nutrient dd {
    margin: 0;
    color: var(--primary-text-color);
    font-variant-numeric: tabular-nums;
    text-align: end;
  }

  @container recipe-detail (min-width: 720px) {
    .recipe-hero:has(.detail-image) {
      flex-direction: row;
      align-items: flex-start;
    }

    .recipe-hero.image-right:has(.detail-image) {
      flex-direction: row-reverse;
    }

    .recipe-hero.image-top:has(.detail-image) {
      flex-direction: column;
      align-items: stretch;
    }

    .recipe-hero:not(.image-top):has(.detail-image) .recipe-hero-media {
      flex-shrink: 0;
      max-width: var(--recipe-media-max-width, 45%);
    }

    .recipe-hero:not(.image-top) .recipe-hero-media:has(.image-loading, .image-error) {
      width: var(--recipe-media-max-width, 45%);
    }

    .recipe-hero .zone-beside_image {
      flex: 1;
    }

    .recipe-zone:not(.zone-below_image) :is(.recipe-inline, .recipe-time-chips) {
      justify-content: flex-start;
    }
  }

  @container recipe-detail (min-width: 870px) {
    .recipe-detail-columns.two-columns {
      display: flex;
      flex-direction: row;
      align-items: flex-start;
      gap: var(--ha-space-8, 32px);
    }

    .two-columns .recipe-column {
      flex: 1 1 0;
    }

    .two-columns .main-column {
      flex-grow: 2;
    }

    .two-columns .sticky-column {
      position: sticky;
      top: 0;
    }

    .two-columns .sticky-column .recipe-section {
      max-height: calc(100dvh - 180px);
    }

    .two-columns .sticky-column .recipe-section-content {
      min-height: 0;
      overflow-y: auto;
      scrollbar-width: none;
    }

    .two-columns .sticky-column .recipe-section-content::-webkit-scrollbar {
      display: none;
    }
  }

  .detail-image {
    --detail-image-max-height: var(--mealie-dialog-image-height, clamp(160px, 30vh, 320px));
    position: relative;
    width: fit-content;
    max-width: 100%;
    overflow: hidden;
    border-radius: var(--ha-border-radius-md, 8px);
    margin: 0 auto var(--ha-space-5, 20px);
  }

  .detail-image.image-loading,
  .detail-image.image-error {
    width: 100%;
    height: var(--detail-image-max-height);
    background-color: var(--secondary-background-color);
  }

  .detail-image-img {
    display: block;
    max-width: 100%;
    max-height: var(--detail-image-max-height);
  }

  .loading {
    text-align: center;
    padding: var(--ha-space-6, 24px);
    color: var(--secondary-text-color);
  }

  .dialog-servings-control {
    display: flex;
    align-items: center;
    gap: var(--ha-space-2, 8px);
    padding: var(--ha-space-2, 8px) 0 var(--ha-space-3, 12px) 0;
  }

  .dialog-servings-btn {
    --ha-icon-button-size: 30px;
    --mdc-icon-button-size: 30px;
    --mdc-icon-size: 16px;
  }

  .dialog-servings-btn[disabled] {
    color: var(--disabled-text-color, var(--secondary-text-color));
  }

  .dialog-servings-value {
    font-size: var(--ha-font-size-m, 14px);
    color: var(--primary-text-color);
    min-width: 72px;
    text-align: center;
    user-select: none;
  }

  .ingredient-list-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: var(--ha-space-1, 4px) 0 var(--ha-space-2, 8px) 0;
    border-bottom: 1px solid var(--divider-color);
    margin-bottom: var(--ha-space-1, 4px);
  }

  .ingredient-list-title {
    font-size: var(--ha-font-size-m, 14px);
    font-weight: var(--ha-font-weight-bold, 700);
    color: var(--primary-text-color);
    text-transform: uppercase;
  }

  .ingredient-list {
    display: flex;
    flex-direction: column;
    gap: 2px;
    max-height: 320px;
    overflow-y: auto;
  }

  .ingredient-section-title {
    font-size: var(--ha-font-size-s, 12px);
    font-weight: var(--ha-font-weight-bold, 700);
    color: var(--secondary-text-color);
    text-transform: uppercase;
    padding: var(--ha-space-2, 8px) var(--ha-space-1, 4px) 2px var(--ha-space-1, 4px);
  }

  .ingredient-item {
    display: flex;
    align-items: center;
    gap: var(--ha-space-1, 4px);
    cursor: pointer;
    border-radius: var(--ha-border-radius-sm, 4px);
    padding: 2px var(--ha-space-1, 4px);
    transition: background var(--ha-animation-duration-instant, 75ms);
  }

  .ingredient-shopping-bar {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: flex-end;
    gap: var(--ha-space-2, 8px);
    padding-top: var(--ha-space-2, 8px);
  }

  .ingredient-shopping-bar ha-selector {
    flex: 1 1 180px;
  }

  .ingredient-item:hover {
    background: var(--secondary-background-color);
  }

  .ingredient-item-text {
    font-size: var(--ha-font-size-m, 14px);
    color: var(--primary-text-color);
    flex: 1;
  }

  .cook-mode {
    display: flex;
    flex-direction: column;
    gap: var(--ha-space-4, 16px);
    outline: none;
  }

  .cook-progress {
    display: flex;
    flex-direction: column;
    gap: var(--ha-space-1, 4px);
  }

  .cook-step-counter,
  .cook-section-label {
    font-size: var(--ha-font-size-s, 12px);
    font-weight: var(--ha-font-weight-bold, 700);
    color: var(--secondary-text-color);
    text-transform: uppercase;
  }

  .cook-progress-track {
    height: var(--ha-space-1, 4px);
    border-radius: var(--ha-border-radius-pill, 9999px);
    background: var(--divider-color);
    overflow: hidden;
  }

  .cook-progress-fill {
    height: 100%;
    background: var(--primary-color);
    transition: width var(--ha-animation-duration-normal, 250ms) ease;
  }

  .cook-step-title {
    margin: 0;
    font-size: var(--ha-font-size-l, 16px);
    color: var(--primary-text-color);
  }

  .cook-step-text {
    margin: 0;
    font-size: var(--ha-font-size-l, 14px);
    line-height: var(--ha-line-height-normal, 1.5);
    color: var(--primary-text-color);
    white-space: pre-line;
  }

  .cook-ingredients ul {
    margin: var(--ha-space-1, 4px) 0 0;
    padding-left: var(--ha-space-5, 20px);
  }

  .cook-ingredients li {
    font-size: var(--ha-font-size-m, 14px);
    color: var(--primary-text-color);
  }

  .cook-timer-controls {
    display: flex;
    flex-wrap: wrap;
    gap: var(--ha-space-2, 8px);
  }

  .cook-custom-timer {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: var(--ha-space-2, 8px);
  }

  .cook-timers {
    display: flex;
    flex-direction: column;
    gap: var(--ha-space-2, 8px);
  }

  .cook-timer {
    display: flex;
    align-items: center;
    gap: var(--ha-space-2, 8px);
    padding: var(--ha-space-1, 4px) var(--ha-space-1, 4px) var(--ha-space-1, 4px) var(--ha-space-3, 12px);
    border-radius: var(--ha-border-radius-md, 8px);
    background: var(--secondary-background-color);
    color: var(--primary-text-color);
  }

  .cook-timer.done {
    background: var(--warning-color);
    color: var(--text-primary-color);
  }

  .cook-timer-label {
    flex: 1;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .cook-timer-value {
    font-variant-numeric: tabular-nums;
    font-weight: var(--ha-font-weight-bold, 700);
  }

  :host(.card-cook-timers) .cook-timers {
    padding: var(--ha-space-3, 12px) var(--ha-space-4, 16px) 0;
  }

  .cook-mode {
    touch-action: pan-y;
  }

  .ingredient-item.checked .ingredient-item-text {
    text-decoration: line-through;
    color: var(--secondary-text-color);
  }

  .dialog-ingredient-list {
    max-height: none;
    overflow-y: visible;
  }

  .dialog-ingredient-list .ingredient-item.checked .ingredient-item-text {
    text-decoration: none;
    color: var(--primary-text-color);
    font-weight: var(--ha-font-weight-medium, 500);
  }

  .recipe-source-link {
    display: inline-flex;
    align-items: center;
    gap: var(--ha-space-1, 4px);
    align-self: center;
    color: var(--primary-color);
    font-size: var(--ha-font-size-s, 12px);
    text-decoration: none;
  }

  .recipe-source-link ha-icon {
    --mdc-icon-size: 16px;
  }

  .recipe-tags {
    padding: 0 var(--ha-space-2, 8px);
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: var(--ha-space-1, 4px);
  }

  .recipe-tag {
    padding: 2px var(--ha-space-2, 8px);
    border-radius: var(--ha-border-radius-pill, 9999px);
    background: var(--secondary-background-color);
    color: var(--secondary-text-color);
    font-size: var(--ha-font-size-s, 12px);
    line-height: 1.5;
  }

  .plan-toolbar {
    display: flex;
    align-items: center;
    gap: var(--ha-space-2, 8px);
    padding: var(--ha-space-2, 8px) var(--ha-space-2, 8px) 0;
  }

  .recipe-pagination {
    display: flex;
    align-items: center;
    padding-top: var(--ha-space-2, 8px);
  }

  .plan-navigation {
    display: flex;
    align-items: center;
    flex: 1;
    min-width: 0;
  }

  .plan-range-label {
    flex: 1;
    min-width: 0;
    text-align: center;
    font-weight: var(--ha-font-weight-medium, 500);
    color: var(--primary-text-color);
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .plan-shopping-button {
    margin-left: auto;
  }

  .recipe-filters {
    display: flex;
    flex-wrap: wrap;
    gap: var(--ha-space-1, 4px);
    margin-bottom: var(--ha-space-2, 8px);
  }

  .filter-chip {
    border: 1px solid transparent;
    cursor: pointer;
    font-family: inherit;
  }

  .filter-chip:focus-visible {
    outline: 2px solid var(--primary-color);
    outline-offset: 1px;
  }

  .filter-toggle {
    position: relative;
    margin-left: auto;
  }

  .filter-badge {
    position: absolute;
    top: 2px;
    right: 2px;
    min-width: 16px;
    height: 16px;
    padding: 0 4px;
    box-sizing: border-box;
    border-radius: var(--ha-border-radius-pill, 9999px);
    background: var(--primary-color);
    color: var(--text-primary-color);
    font-size: 10px;
    line-height: 16px;
    text-align: center;
    pointer-events: none;
  }

  .filter-clear {
    border: none;
    background: none;
    padding: 2px var(--ha-space-1, 4px);
    color: var(--primary-color);
    font-family: inherit;
    font-size: var(--ha-font-size-s, 12px);
    cursor: pointer;
  }

  .filter-clear:focus-visible {
    outline: 2px solid var(--primary-color);
    outline-offset: 1px;
  }

  .filter-chip.selected {
    border-color: var(--primary-color);
    background: var(--primary-color);
    color: var(--text-primary-color);
  }

  .recipe-tag.category {
    background: rgba(var(--rgb-primary-color, 3, 169, 244), 0.15);
    color: var(--primary-color);
  }

  .cook-nav {
    position: sticky;
    bottom: 0;
    display: flex;
    justify-content: space-between;
    gap: var(--ha-space-2, 8px);
    padding-top: var(--ha-space-2, 8px);
  }

  .shopping-add-row {
    display: flex;
    align-items: center;
    gap: var(--ha-space-1, 4px);
  }

  .shopping-add-row ha-selector {
    flex: 1;
  }

  .shopping-items {
    list-style: none;
    margin: 0;
    padding: 0;
    display: flex;
    flex-direction: column;
  }

  .shopping-item {
    display: flex;
    align-items: center;
    gap: var(--ha-space-1, 4px);
    min-height: 48px;
    border-bottom: 1px solid var(--divider-color);
  }

  .shopping-item:last-child {
    border-bottom: none;
  }

  .shopping-item-text {
    flex: 1;
    min-width: 0;
    display: flex;
    flex-direction: column;
  }

  .shopping-item-summary {
    font-size: var(--ha-font-size-m, 14px);
    color: var(--primary-text-color);
    overflow-wrap: anywhere;
  }

  .shopping-item-description {
    font-size: var(--ha-font-size-s, 12px);
    color: var(--secondary-text-color);
  }

  .shopping-item.completed .shopping-item-summary {
    color: var(--secondary-text-color);
    text-decoration: line-through;
  }

  .shopping-item-remove {
    --mdc-icon-button-size: 36px;
    color: var(--secondary-text-color);
  }

  .shopping-completed {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: var(--ha-space-2, 8px);
  }

  .shopping-completed .shopping-items {
    align-self: stretch;
  }
`;
