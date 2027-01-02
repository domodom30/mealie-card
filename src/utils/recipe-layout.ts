import { RECIPE_COLLAPSIBLE_SECTIONS, RECIPE_ZONES, type RecipeCollapsibleSection, type RecipeElement, type RecipeLayoutOptions, type RecipeZone } from '../types';

export type RecipeZones = Record<RecipeZone, RecipeElement[]>;

export const DEFAULT_CONTENT_MAX_WIDTH = 1200;
export const MIN_CONTENT_MAX_WIDTH = 400;
export const MAX_CONTENT_MAX_WIDTH = 3000;

const DEFAULT_ZONES: RecipeZones = {
  below_image: ['rating', 'favorite'],
  beside_image: ['description'],
  top: ['categories', 'tags', 'source', 'times'],
  left: ['ingredients'],
  right: ['instructions'],
  bottom: ['notes', 'nutrition'],
};

const IMAGE_SIZES: Record<string, { maxHeight: string; maxWidth: string }> = {
  small: { maxHeight: 'clamp(100px, 18vh, 180px)', maxWidth: '30%' },
  medium: { maxHeight: 'clamp(160px, 30vh, 320px)', maxWidth: '45%' },
  large: { maxHeight: 'clamp(220px, 50vh, 560px)', maxWidth: '60%' },
};

export function resolveRecipeZones(layout?: RecipeLayoutOptions): RecipeZones {
  const known = new Set(RECIPE_ZONES.flatMap((zone) => DEFAULT_ZONES[zone]));
  const placed = new Set<RecipeElement>();
  const zones = {} as RecipeZones;

  for (const zone of RECIPE_ZONES) {
    const requested = layout?.[zone];
    zones[zone] = (Array.isArray(requested) ? requested : []).filter((element) => {
      if (!known.has(element) || placed.has(element)) return false;
      placed.add(element);
      return true;
    });
  }
  for (const zone of RECIPE_ZONES) zones[zone].push(...DEFAULT_ZONES[zone].filter((element) => !placed.has(element)));
  return zones;
}

export function moveRecipeElement(zones: RecipeZones, element: RecipeElement, step: -1 | 1): RecipeZones {
  const zoneIndex = RECIPE_ZONES.findIndex((zone) => zones[zone].includes(element));
  const zone = RECIPE_ZONES[zoneIndex];
  if (!zone) return zones;

  const position = zones[zone].indexOf(element);
  const others = zones[zone].filter((entry) => entry !== element);
  const target = position + step;
  if (target >= 0 && target <= others.length) return { ...zones, [zone]: [...others.slice(0, target), element, ...others.slice(target)] };

  const neighbour = RECIPE_ZONES[zoneIndex + step];
  if (!neighbour) return zones;
  const moved = step < 0 ? [...zones[neighbour], element] : [element, ...zones[neighbour]];
  return { ...zones, [zone]: others, [neighbour]: moved };
}

export function collapsedSections(layout?: RecipeLayoutOptions): ReadonlySet<RecipeCollapsibleSection> {
  const collapsed = Array.isArray(layout?.collapsed) ? layout.collapsed : [];
  return new Set(RECIPE_COLLAPSIBLE_SECTIONS.filter((section) => collapsed.includes(section)));
}

export function recipeLayoutStyles(layout?: RecipeLayoutOptions): Record<string, string> {
  const styles: Record<string, string> = {};
  const size = IMAGE_SIZES[layout?.image_size ?? ''];
  if (size) {
    styles['--mealie-dialog-image-height'] = size.maxHeight;
    styles['--recipe-media-max-width'] = size.maxWidth;
  }
  const maxWidth = Number(layout?.max_width);
  if (maxWidth > 0) {
    styles['--mealie-dialog-content-max-width'] = `${Math.min(MAX_CONTENT_MAX_WIDTH, Math.max(MIN_CONTENT_MAX_WIDTH, maxWidth))}px`;
  }
  return styles;
}
