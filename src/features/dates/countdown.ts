import type { ImportantDate } from '@/features/dates/dates-api';

const DAY_MS = 24 * 60 * 60 * 1000;

/** Whole days from today, in the phone's time zone. Negative once a one-time date has passed. */
export function getDaysUntil(
  { date, repeatsYearly }: Pick<ImportantDate, 'date' | 'repeatsYearly'>,
  now = new Date(),
): number {
  const [year, month, day] = date.split('-').map(Number);
  const today = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
  const daysTo = (target: number) => Math.round((target - today) / DAY_MS);

  const first = daysTo(Date.UTC(year, month - 1, day));
  if (!repeatsYearly || first >= 0) return first;

  // In years without 29 February, Date.UTC moves that day to 1 March.
  const thisYear = daysTo(Date.UTC(now.getFullYear(), month - 1, day));
  return thisYear >= 0 ? thisYear : daysTo(Date.UTC(now.getFullYear() + 1, month - 1, day));
}

/** Whole days since a moment, counted by calendar day on this phone. */
export function getDaysSince(isoDateTime: string, now = new Date()): number {
  const toDay = (date: Date) => Date.UTC(date.getFullYear(), date.getMonth(), date.getDate());
  return Math.round((toDay(now) - toDay(new Date(isoDateTime))) / DAY_MS);
}

export function formatCountdown(days: number): string {
  if (days < 0) return 'Passed';
  if (days === 0) return 'Today';
  return days === 1 ? 'Tomorrow' : `In ${days} days`;
}

/** Soonest first, with dates that have passed at the end. */
export function sortByNext(dates: ImportantDate[]) {
  return dates
    .map((item) => ({ ...item, days: getDaysUntil(item) }))
    .sort((a, b) => Number(a.days < 0) - Number(b.days < 0) || a.days - b.days);
}
