import { describe, expect, it } from 'vitest';
import { localizeForLang, SUPPORTED_LANGUAGES } from '../src/utils/translate.js';

type Tree = { [key: string]: string | Tree };

const translationTrees = import.meta.glob<Tree>('../src/translations/*.json', { eager: true, import: 'default' });
const REGIONAL_OVERRIDES = ['fr-BE', 'fr-CA'];

function flatten(tree: Tree, prefix = ''): [string, string][] {
  return Object.entries(tree).flatMap(([key, value]) => (typeof value === 'string' ? [[`${prefix}${key}`, value]] : flatten(value, `${prefix}${key}.`)));
}

function readLanguage(lang: string): Map<string, string> {
  return new Map(flatten(translationTrees[`../src/translations/${lang}.json`]));
}

function placeholders(text: string): string[] {
  return (text.match(/\{\w+\}/g) ?? []).sort();
}

const english = readLanguage('en');
const files = Object.keys(translationTrees).map((path) => path.replace(/^.*\/|\.json$/g, ''));

describe('translation files', () => {
  it('are all registered', () => {
    expect([...SUPPORTED_LANGUAGES].sort()).toEqual(files.sort());
  });

  it.each(files.filter((lang) => !REGIONAL_OVERRIDES.includes(lang)))('%s has every key', (lang) => {
    expect([...readLanguage(lang).keys()].sort()).toEqual([...english.keys()].sort());
  });

  it.each(files)('%s only uses known keys and the same placeholders', (lang) => {
    for (const [key, text] of readLanguage(lang)) {
      expect(english.has(key), key).toBe(true);
      expect(placeholders(text), key).toEqual(placeholders(english.get(key) ?? ''));
    }
  });
});

describe('localizeForLang', () => {
  it('falls back to the base language, then English, then the key', () => {
    expect(localizeForLang('fr-CA', 'common.dinner')).toBe('Souper');
    expect(localizeForLang('de-AT', 'common.dinner')).toBe(localizeForLang('de', 'common.dinner'));
    expect(localizeForLang('xx', 'common.dinner')).toBe(english.get('common.dinner'));
    expect(localizeForLang('en', 'common.unknown_key')).toBe('common.unknown_key');
  });
});
