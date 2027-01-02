import { describe, expect, it } from 'vitest';
import type { RecipeElement, RecipeLayoutOptions } from '../src/types.js';
import { collapsedSections, moveRecipeElement, recipeLayoutStyles, resolveRecipeZones } from '../src/utils/recipe-layout.js';

const DEFAULT = resolveRecipeZones();

describe('resolveRecipeZones', () => {
  it('moves the listed elements and keeps the others in their usual place', () => {
    const zones = resolveRecipeZones({ left: ['nutrition', 'ingredients'], beside_image: ['times'] });
    expect(zones).toEqual({ ...DEFAULT, left: ['nutrition', 'ingredients'], beside_image: ['times', 'description'], top: ['categories', 'tags', 'source'], bottom: ['notes'] });
  });

  it('ignores unknown, repeated and malformed entries', () => {
    const layout = { left: ['notes', 'notes', 'unknown'], right: ['notes'], top: 'times' } as unknown as RecipeLayoutOptions;
    const elements = Object.values(resolveRecipeZones(layout)).flat();
    expect([...elements].sort()).toEqual(Object.values(DEFAULT).flat().sort());
    expect(resolveRecipeZones(layout).left).toEqual(['notes', 'ingredients']);
  });
});

describe('moveRecipeElement', () => {
  it('swaps inside a zone, then crosses to the next one', () => {
    const swapped = moveRecipeElement(DEFAULT, 'source', 1);
    expect(swapped.top).toEqual(['categories', 'tags', 'times', 'source']);
    const crossed = moveRecipeElement(swapped, 'source', 1);
    expect(crossed.top).toEqual(['categories', 'tags', 'times']);
    expect(crossed.left).toEqual(['source', 'ingredients']);
    expect(moveRecipeElement(crossed, 'source', -1)).toEqual(swapped);
  });

  it('stops at both ends', () => {
    expect(moveRecipeElement(DEFAULT, 'rating', -1)).toEqual(DEFAULT);
    expect(moveRecipeElement(DEFAULT, 'nutrition', 1)).toEqual(DEFAULT);
  });

  it('can bring any element through every zone without losing one', () => {
    let zones = DEFAULT;
    for (let i = 0; i < 20; i += 1) zones = moveRecipeElement(zones, 'rating', 1);
    expect(zones.bottom[zones.bottom.length - 1]).toBe<RecipeElement>('rating');
    expect(Object.values(zones).flat()).toHaveLength(Object.values(DEFAULT).flat().length);
  });
});

describe('appearance', () => {
  it('leaves the theme in charge by default', () => {
    expect(recipeLayoutStyles()).toEqual({});
    expect(recipeLayoutStyles({ image_size: 'huge' as never, max_width: 'x' as never })).toEqual({});
  });

  it('applies the image size and a reasonable width', () => {
    expect(recipeLayoutStyles({ image_size: 'small' })['--recipe-media-max-width']).toBe('30%');
    expect(recipeLayoutStyles({ max_width: 900 })).toEqual({ '--mealie-dialog-content-max-width': '900px' });
    expect(recipeLayoutStyles({ max_width: 10 })).toEqual({ '--mealie-dialog-content-max-width': '400px' });
  });

  it('only folds known sections', () => {
    expect([...collapsedSections({ collapsed: ['nutrition', 'tags' as never] })]).toEqual(['nutrition']);
  });
});
