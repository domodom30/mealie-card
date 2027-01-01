import { describe, expect, it } from 'vitest';
import { buildRecipeImageUrls } from '../src/utils/image-proxy.js';
import { buildRecipeWebUrl, imageBaseUrls, isHttpUrl, isImageSource } from '../src/utils/mealie-url.js';

describe('URL validation', () => {
  it.each(['javascript:alert(1)', 'data:text/html,x', 'mealie.test', '', undefined])('rejects %s as a link', (url) => {
    expect(isHttpUrl(url)).toBe(false);
    expect(buildRecipeWebUrl(url, 'soup')).toBeNull();
  });

  it('accepts local paths as an image source, but not protocol-relative URLs', () => {
    expect(isImageSource('/local/mealie')).toBe(true);
    expect(isImageSource('//evil.test/x')).toBe(false);
  });
});

describe('buildRecipeWebUrl', () => {
  it('builds the Mealie page address and encodes its segments', () => {
    expect(buildRecipeWebUrl('https://mealie.test/', 'soup')).toBe('https://mealie.test/g/home/r/soup');
    expect(buildRecipeWebUrl('https://mealie.test', 'a/b', 'my group')).toBe('https://mealie.test/g/my%20group/r/a%2Fb');
  });
});

describe('recipe images', () => {
  const recipe = { recipe_id: 'id1', slug: 'soup', image: 'euV9' };

  it('tries image_url first, then url', () => {
    const bases = imageBaseUrls({ url: 'https://mealie.test/', image_url: '/local/mealie' });
    expect(buildRecipeImageUrls(recipe, bases)).toEqual([
      '/local/mealie/id1/images/min-original.webp',
      'https://mealie.test/api/media/recipes/id1/images/min-original.webp',
    ]);
  });

  it('ignores an unsafe image_url', () => {
    expect(imageBaseUrls({ url: 'https://mealie.test', image_url: 'javascript:alert(1)' })).toEqual(['https://mealie.test']);
  });

  it('uses a direct image address as is', () => {
    expect(buildRecipeImageUrls({ ...recipe, image: 'https://cdn.test/a.jpg' }, ['https://mealie.test'])).toEqual(['https://cdn.test/a.jpg']);
  });
});
