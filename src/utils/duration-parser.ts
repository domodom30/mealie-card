import { localizeForLang } from './translate.js';

export interface ParsedDuration {
  seconds: number;
  label: string;
  isRange: boolean;
}

type DurationUnit = 'hour' | 'minute' | 'second';

interface DurationMatch extends ParsedDuration {
  unit: DurationUnit;
  start: number;
  end: number;
}

interface DurationParser {
  pattern: RegExp;
  units: Map<string, DurationUnit>;
}

const SECONDS_PER_UNIT: Record<DurationUnit, number> = { hour: 3600, minute: 60, second: 1 };
const UNIT_TRANSLATION_KEYS: Record<DurationUnit, readonly string[]> = {
  hour: ['time.hour', 'time.hours', 'time.hour_short'],
  minute: ['time.minute', 'time.minutes', 'time.minute_short'],
  second: ['time.second', 'time.seconds'],
};
const COMMON_ALIASES: Record<DurationUnit, readonly string[]> = {
  hour: ['hr', 'hrs'],
  minute: ['mins', 'mn'],
  second: ['sec', 'secs', 's'],
};
const LANGUAGE_ALIASES: Record<string, Partial<Record<DurationUnit, readonly string[]>>> = {
  de: { second: ['sek'] },
  pl: { hour: ['godzin'], minute: ['minut'], second: ['sekund', 'sek'] },
  ro: { hour: ['de ore'], minute: ['de minute'], second: ['de secunde'] },
  sv: { hour: ['tim'], second: ['sek'] },
};

const VULGAR_FRACTIONS: Record<string, number> = {
  '⅛': 1 / 8,
  '¼': 1 / 4,
  '⅓': 1 / 3,
  '⅜': 3 / 8,
  '½': 1 / 2,
  '⅝': 5 / 8,
  '⅔': 2 / 3,
  '¾': 3 / 4,
  '⅞': 7 / 8,
};
const VULGAR_CLASS = `[${Object.keys(VULGAR_FRACTIONS).join('')}]`;
const NUMBER_PATTERN = `(?:\\d+\\s*${VULGAR_CLASS}|${VULGAR_CLASS}|\\d+\\s+\\d+[/⁄]\\d+|\\d+[/⁄]\\d+|\\d+(?:[.,]\\d+)?)`;
const QUANTITY_AFTER_NUMBER = '\\s*(?:°|%|[kmcd]?[gl](?!\\p{L}))';

const ENDS_INSIDE_NUMBER = /\d[.,/⁄]?$/;

const parsersByLang = new Map<string, DurationParser>();

function escapeRegExp(term: string): string {
  return term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function unitTerms(language: string, unit: DurationUnit): string[] {
  const translated = UNIT_TRANSLATION_KEYS[unit].map((key) => localizeForLang(language, key));
  const aliases = LANGUAGE_ALIASES[language.split('-')[0]]?.[unit] ?? [];
  return [...translated, ...aliases, ...COMMON_ALIASES[unit]].map((term) => term.toLowerCase().trim());
}

function collectUnitTerms(lang: string): Map<string, DurationUnit> {
  const units = new Map<string, DurationUnit>();
  for (const language of new Set([lang, 'en'])) {
    for (const unit of Object.keys(UNIT_TRANSLATION_KEYS) as DurationUnit[]) {
      for (const term of unitTerms(language, unit)) {
        if (!units.has(term)) units.set(term, unit);
      }
    }
  }
  return units;
}

function buildParser(lang: string): DurationParser {
  const units = collectUnitTerms(lang);
  const allTerms = [...units.keys()].sort((a, b) => b.length - a.length).map(escapeRegExp);
  const shortHourTerms = [lang, 'en'].map((language) => escapeRegExp(localizeForLang(language, 'time.hour_short').toLowerCase()));
  const unitPattern = `(${allTerms.join('|')})(?!\\p{L})`;
  const minutesEnd = `(?!\\d|[.,/⁄]\\d|\\s*[-–]\\s*\\d|\\s*(?:${allTerms.join('|')})(?!\\p{L})|${QUANTITY_AFTER_NUMBER})`;
  const hoursThenBareMinutes = `(\\d+)\\s*(?:${shortHourTerms.join('|')})\\s*([0-5]\\d)${minutesEnd}`;
  const amountWithUnit = `(${NUMBER_PATTERN})(?:\\s*[-–]\\s*(${NUMBER_PATTERN}))?\\s*${unitPattern}`;
  return { pattern: new RegExp(`${hoursThenBareMinutes}|${amountWithUnit}`, 'giu'), units };
}

function getParser(lang: string): DurationParser {
  let parser = parsersByLang.get(lang);
  if (!parser) {
    parser = buildParser(lang);
    parsersByLang.set(lang, parser);
  }
  return parser;
}

function parseSimpleNumber(value: string): number {
  const [numerator, denominator] = value.split(/[/⁄]/);
  if (denominator !== undefined) return Number(denominator) ? Number(numerator) / Number(denominator) : 0;
  return VULGAR_FRACTIONS[value] ?? Number(value.replace(',', '.'));
}

function parseNumber(value: string): number {
  return value
    .replace(new RegExp(VULGAR_CLASS), ' $&')
    .trim()
    .split(/\s+/)
    .reduce((total, part) => total + parseSimpleNumber(part), 0);
}

function readMatches(text: string, { pattern, units }: DurationParser): DurationMatch[] {
  const matches: DurationMatch[] = [];
  for (const match of text.matchAll(pattern)) {
    if (ENDS_INSIDE_NUMBER.test(text.slice(0, match.index))) continue;
    const [label, hours, bareMinutes, first, last, term] = match as (string | undefined)[] & { 0: string };
    const position = { label, start: match.index, end: match.index + label.length };
    if (hours !== undefined && bareMinutes !== undefined) {
      matches.push({ ...position, unit: 'minute', seconds: Number(hours) * 3600 + Number(bareMinutes) * 60, isRange: false });
      continue;
    }
    const unit = units.get(term?.toLowerCase() ?? '');
    const amount = last ?? first;
    if (!unit || amount === undefined) continue;
    matches.push({ ...position, unit, seconds: Math.round(parseNumber(amount) * SECONDS_PER_UNIT[unit]), isRange: last !== undefined });
  }
  return matches;
}

function continuesPrevious(previous: DurationMatch | undefined, current: DurationMatch, text: string): previous is DurationMatch {
  return !!previous && SECONDS_PER_UNIT[previous.unit] > SECONDS_PER_UNIT[current.unit] && !text.slice(previous.end, current.start).trim();
}

function mergeCompoundDurations(matches: DurationMatch[], text: string): DurationMatch[] {
  const merged: DurationMatch[] = [];
  for (const current of matches) {
    const previous = merged[merged.length - 1];
    if (continuesPrevious(previous, current, text)) {
      merged[merged.length - 1] = {
        ...current,
        seconds: previous.seconds + current.seconds,
        label: text.slice(previous.start, current.end),
        start: previous.start,
        isRange: previous.isRange || current.isRange,
      };
    } else {
      merged.push(current);
    }
  }
  return merged;
}

export function parseDurations(text: string, lang: string): ParsedDuration[] {
  return mergeCompoundDurations(readMatches(text, getParser(lang)), text).map(({ seconds, label, isRange }) => ({ seconds, label, isRange }));
}

export function parseWholeDuration(text: string, lang: string): number | null {
  const [duration, ...others] = parseDurations(text, lang);
  return duration && !others.length && !duration.isRange && duration.label === text ? duration.seconds : null;
}
