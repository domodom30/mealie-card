import { css } from 'lit';

export const editorStyles = css`
  ha-expansion-panel + ha-expansion-panel,
  ha-form + ha-expansion-panel,
  ha-expansion-panel + ha-form {
    border-radius: var(--ha-border-radius-md, 8px);
    margin-top: var(--ha-space-2, 8px);
    margin-bottom: var(--ha-space-2, 8px);
  }
  .switch-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--ha-space-4, 16px);
    width: 100%;
    min-height: var(--ha-space-10, 40px);
    color: var(--primary-text-color);
    font-family: var(--ha-font-family-body, inherit);
    font-size: var(--ha-font-size-m, 14px);
    line-height: var(--ha-line-height-normal, 1.5);
    cursor: pointer;
  }
  .switch-row.disabled {
    color: var(--disabled-text-color);
    cursor: default;
  }
  .switch-label {
    flex: 1;
    min-width: 0;
  }
  .settings-fields {
    padding-bottom: var(--ha-space-2, 8px);
  }
  .settings-fields ha-selector:first-child {
    display: block;
    padding-top: var(--ha-space-3, 12px);
    padding-bottom: var(--ha-space-3, 12px);
  }
  .settings-fields .switch-row:first-child {
    padding-top: var(--ha-space-2, 8px);
  }
  .press-action-fields {
    display: flex;
    flex-direction: column;
    gap: var(--ha-space-3, 12px);
    padding: var(--ha-space-3, 12px) 0;
  }
  .settings-fields .press-action-fields ha-selector {
    padding: 0;
  }
  .nested-panel {
    margin-top: var(--ha-space-2, 8px);
  }

  .entry-type-chips {
    display: flex;
    flex-wrap: wrap;
    gap: var(--ha-space-2, 8px);
    padding: var(--ha-space-2, 8px) 0;
  }
  .entry-chip {
    padding: var(--ha-space-1, 4px) var(--ha-space-3, 12px);
    border-radius: var(--ha-border-radius-pill, 9999px);
    border: 1px solid var(--outline-color);
    background: none;
    color: var(--primary-text-color);
    cursor: pointer;
    font-size: var(--ha-font-size-m, 14px);
    transition:
      background var(--ha-animation-duration-fast, 150ms),
      color var(--ha-animation-duration-fast, 150ms),
      border-color var(--ha-animation-duration-fast, 150ms);
  }
  .entry-chip.active {
    background: var(--primary-color);
    color: var(--text-primary-color);
    border-color: var(--primary-color);
  }

  .layout-editor {
    display: flex;
    flex-direction: column;
    gap: var(--ha-space-3, 12px);
    padding: var(--ha-space-3, 12px) 0;
  }
  .layout-zone {
    border: 1px solid var(--divider-color);
    border-radius: var(--ha-border-radius-md, 8px);
    padding: var(--ha-space-2, 8px) var(--ha-space-3, 12px);
  }
  .layout-zone-title {
    color: var(--secondary-text-color);
    font-size: var(--ha-font-size-s, 12px);
    font-weight: var(--ha-font-weight-medium, 500);
  }
  .layout-zone-empty {
    padding: var(--ha-space-2, 8px) 0;
    color: var(--disabled-text-color);
    font-size: var(--ha-font-size-m, 14px);
  }
  .layout-row {
    display: flex;
    align-items: center;
    gap: var(--ha-space-1, 4px);
  }
  .layout-row .switch-row {
    flex: 1;
    min-width: 0;
    margin-inline-start: var(--ha-space-2, 8px);
  }
  .layout-move {
    display: flex;
    padding: var(--ha-space-1, 4px);
    border: none;
    border-radius: var(--ha-border-radius-sm, 4px);
    background: none;
    color: var(--secondary-text-color);
    cursor: pointer;
    --mdc-icon-size: 20px;
  }
  .layout-move:hover:not(:disabled) {
    background: var(--secondary-background-color);
    color: var(--primary-text-color);
  }
  .layout-move:focus-visible {
    outline: 2px solid var(--primary-color);
  }
  .layout-move:disabled {
    color: var(--disabled-text-color);
    cursor: default;
  }

  .editor-version {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: var(--ha-space-2, 8px);
    margin-top: var(--ha-space-4, 16px);
    padding-top: var(--ha-space-3, 12px);
    font-size: var(--ha-font-size-s, 12px);
    color: var(--secondary-text-color);
  }

  .editor-support {
    display: inline-flex;
    align-items: center;
    gap: var(--ha-space-1, 4px);
    color: var(--primary-color);
    --mdc-icon-size: 18px;
  }

  .editor-version-number {
    padding: var(--ha-space-half, 2px) var(--ha-space-2, 8px);
    border-radius: var(--ha-border-radius-pill, 9999px);
    background: var(--accent-color);
    color: var(--text-accent-color, var(--text-primary-color));
    font-weight: var(--ha-font-weight-medium, 500);
  }
`;
