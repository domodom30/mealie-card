import type { RecipeInstruction } from '../types.js';
import { parseDurations } from './duration-parser.js';
import { formatDuration } from './format.js';

export interface StepDuration {
  seconds: number;
  label: string;
}

const MAX_TIMER_SECONDS = 24 * 3600;

function isUsableDuration(duration: StepDuration): boolean {
  return duration.seconds > 0 && duration.seconds <= MAX_TIMER_SECONDS;
}

function withoutDuplicates(durations: StepDuration[]): StepDuration[] {
  const seen = new Set<number>();
  return durations.filter((duration) => !seen.has(duration.seconds) && !!seen.add(duration.seconds));
}

export function extractStepDurations(text: string | undefined, lang: string): StepDuration[] {
  if (!text) return [];
  return withoutDuplicates(
    parseDurations(text, lang)
      .map(({ seconds, label }) => ({ seconds, label }))
      .filter(isUsableDuration)
  );
}

function timerLabel(seconds: number, lang: string): string {
  return seconds % 60 ? formatCountdown(seconds) : formatDuration(seconds, lang);
}

export function stepTimerSuggestions(step: RecipeInstruction, lang: string): StepDuration[] {
  const fromText = extractStepDurations(step.text, lang);
  const seconds = step.duration_seconds ?? 0;
  if (fromText.some((duration) => duration.seconds === seconds)) return fromText;
  return [{ seconds, label: timerLabel(seconds, lang) }, ...fromText].filter(isUsableDuration);
}

export function formatCountdown(totalSeconds: number): string {
  const seconds = Math.max(0, Math.round(totalSeconds));
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const rest = String(seconds % 60).padStart(2, '0');
  return hours ? `${hours}:${String(minutes).padStart(2, '0')}:${rest}` : `${minutes}:${rest}`;
}
