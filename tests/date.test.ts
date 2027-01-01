import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { dateFormatWithDay, formatDateRangeLabel, getDateRange, getLocalDateString, resolveDayRange } from '../src/utils/date.js';
import { createFakeHass } from './helpers/hass.js';

const { hass } = createFakeHass();

beforeEach(() => {
  vi.useFakeTimers();
  vi.setSystemTime(new Date(2026, 11, 30, 23, 30));
});

afterEach(() => {
  vi.useRealTimers();
});

describe('resolveDayRange', () => {
  it.each([
    [0, 1, { start: 0, count: 1 }],
    [1, 3, { start: 1, count: 3 }],
    [-1, 1, { start: 0, count: 1 }],
    ['2', 1, { start: 2, count: 1 }],
    ['0-6', 1, { start: 0, count: 7 }],
    ['6 - 0', 1, { start: 0, count: 7 }],
    ['0-60', 1, { start: 0, count: 31 }],
    ['tomorrow', 2, { start: 0, count: 2 }],
    [undefined, 0, { start: 0, count: 1 }],
  ])('resolves %s with %i days', (offset, days, expected) => {
    expect(resolveDayRange(offset, days)).toEqual(expected);
  });
});

describe('getDateRange', () => {
  it('uses the local date and crosses the end of the year', () => {
    expect(getLocalDateString(new Date())).toBe('2026-12-30');
    expect(getDateRange(3)).toEqual(['2026-12-30', '2026-12-31', '2027-01-01']);
    expect(getDateRange(1, 2)).toEqual(['2027-01-01']);
  });
});

describe('day labels', () => {
  it('names today, and tomorrow only in the weekday format', () => {
    expect(dateFormatWithDay('2026-12-30', hass)).toBe('Today');
    expect(dateFormatWithDay('2026-12-31', hass, 'weekday')).toBe('Tomorrow');
    expect(dateFormatWithDay('2026-12-31', hass)).toBe('Thursday, December 31');
    expect(dateFormatWithDay('2027-01-01', hass, 'short')).toBe('Friday, Jan 1');
  });

  it('labels a period with its first and last days', () => {
    expect(formatDateRangeLabel('2026-12-30', '2027-01-05', hass)).toBe('Dec 30 – Jan 5');
    expect(formatDateRangeLabel('2026-12-30', '2026-12-30', hass)).toBe('Today');
  });
});
