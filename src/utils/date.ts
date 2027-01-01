import type { DayHeaderFormat, HomeAssistant } from '../types';
import { localizeForLang } from './translate.js';

interface DayRange {
  start: number;
  count: number;
}

const weekdayFormatters = new Map<string, Intl.DateTimeFormat>();
const shortDateFormatters = new Map<string, Intl.DateTimeFormat>();

function getShortDateFormatter(language: string): Intl.DateTimeFormat {
  let formatter = shortDateFormatters.get(language);
  if (!formatter) {
    formatter = new Intl.DateTimeFormat(language, { month: 'short', day: 'numeric' });
    shortDateFormatters.set(language, formatter);
  }
  return formatter;
}

function parseLocalDate(dateString: string): Date {
  const [year, month, day] = dateString.split('-').map(Number);
  return new Date(year, month - 1, day);
}

const DAY_HEADER_FORMAT_OPTIONS: Record<DayHeaderFormat, Intl.DateTimeFormatOptions> = {
  long: { weekday: 'long', month: 'long', day: 'numeric' },
  short: { weekday: 'long', month: 'short', day: 'numeric' },
  weekday: { weekday: 'long' },
};

function getWeekdayFormatter(language: string, format: DayHeaderFormat): Intl.DateTimeFormat {
  const key = `${language}|${format}`;
  let formatter = weekdayFormatters.get(key);
  if (!formatter) {
    formatter = new Intl.DateTimeFormat(language, DAY_HEADER_FORMAT_OPTIONS[format]);
    weekdayFormatters.set(key, formatter);
  }
  return formatter;
}

function daysFromToday(date: Date): number {
  const today = new Date();
  const todayMidnight = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  return Math.round((date.getTime() - todayMidnight.getTime()) / 86_400_000);
}

function isDayHeaderFormat(format: string | undefined): format is DayHeaderFormat {
  return format !== undefined && Object.prototype.hasOwnProperty.call(DAY_HEADER_FORMAT_OPTIONS, format);
}

export function getLocalDateString(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function getDateRange(days: number, offset = 0): string[] {
  const count = Math.max(1, Math.floor(days));
  const start = Math.floor(offset);
  const base = new Date();
  return Array.from({ length: count }, (_, index) => {
    const date = new Date(base.getFullYear(), base.getMonth(), base.getDate() + start + index);
    return getLocalDateString(date);
  });
}

const DAY_RANGE_PATTERN = /^(\d{1,3})\s*-\s*(\d{1,3})$/;
const SINGLE_DAY_PATTERN = /^\d{1,3}$/;
const MAX_RANGE_DAYS = 31;

export function isValidDayRange(offset: number | string | undefined): boolean {
  if (typeof offset !== 'string') return true;
  const trimmed = offset.trim();
  return !trimmed || SINGLE_DAY_PATTERN.test(trimmed) || DAY_RANGE_PATTERN.test(trimmed);
}

export function resolveDayRange(offset: number | string | undefined, daysToShow: number): DayRange {
  const fallbackCount = Math.max(1, Math.floor(daysToShow || 1));

  if (typeof offset === 'number') return { start: Math.max(0, Math.floor(offset)), count: fallbackCount };
  if (typeof offset !== 'string') return { start: 0, count: fallbackCount };

  const trimmed = offset.trim();
  const range = DAY_RANGE_PATTERN.exec(trimmed);
  if (range) {
    const first = Number(range[1]);
    const last = Number(range[2]);
    return { start: Math.min(first, last), count: Math.min(MAX_RANGE_DAYS, Math.abs(last - first) + 1) };
  }

  if (SINGLE_DAY_PATTERN.test(trimmed)) return { start: Number(trimmed), count: fallbackCount };

  return { start: 0, count: fallbackCount };
}

export function formatDateRangeLabel(first: string, last: string, hass: HomeAssistant): string {
  if (first === last) return dateFormatWithDay(first, hass);
  const formatter = getShortDateFormatter(hass.locale?.language ?? 'en');
  return `${formatter.format(parseLocalDate(first))} – ${formatter.format(parseLocalDate(last))}`;
}

export function dateFormatWithDay(dateString: string, hass: HomeAssistant, format?: DayHeaderFormat): string {
  const language = hass.locale?.language ?? 'en';
  const headerFormat = isDayHeaderFormat(format) ? format : 'long';
  const date = parseLocalDate(dateString);
  const offset = daysFromToday(date);

  if (offset === 0) return localizeForLang(language, 'common.today');
  if (offset === 1 && headerFormat === 'weekday') return localizeForLang(language, 'common.tomorrow');

  return getWeekdayFormatter(language, headerFormat).format(date);
}
