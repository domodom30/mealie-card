import { html, nothing, type TemplateResult } from 'lit';
import type { MealieRecipe, RecipeNote } from '../types';

function hasContent({ title, text }: RecipeNote): boolean {
  return !!title?.trim() || !!text?.trim();
}

export function generalNotes(recipe: MealieRecipe): RecipeNote[] {
  const stepReferences = new Set((recipe.instructions ?? []).flatMap((step) => (step.recipe_notes ?? []).map((note) => note.reference_id)));
  return (recipe.notes ?? []).filter((note) => hasContent(note) && !(note.reference_id && stepReferences.has(note.reference_id)));
}

export function renderNotes(notes: readonly RecipeNote[] | null | undefined): TemplateResult | typeof nothing {
  const shown = (notes ?? []).filter(hasContent);
  if (!shown.length) return nothing;
  return html`${shown.map(
    ({ title, text }) => html`
      <div class="recipe-note">
        ${title?.trim() ? html`<strong class="recipe-note-title">${title}</strong>` : nothing}
        ${text?.trim() ? html`<p class="recipe-note-text">${text}</p>` : nothing}
      </div>
    `
  )}`;
}
