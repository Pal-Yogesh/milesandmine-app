import type { CheckIn, Feeling } from '@/features/check-in/check-in-api';

/** Midnight in the phone's own time zone, on the first day of a month. */
export const startOfMonth = (date: Date, offset = 0) =>
  new Date(date.getFullYear(), date.getMonth() + offset, 1);

/** Tells days apart in the phone's own time zone. */
export const toDayKey = (date: Date) => date.toDateString();

/** Weeks start on Monday. Null fills the places before the first and after the last day. */
export function getWeeks(month: Date): (Date | null)[][] {
  const blanks = (month.getDay() + 6) % 7;
  const dayCount = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate();
  const weekCount = Math.ceil((blanks + dayCount) / 7);

  return Array.from({ length: weekCount }, (_, week) =>
    Array.from({ length: 7 }, (_, weekday) => {
      const day = week * 7 + weekday - blanks + 1;
      return day >= 1 && day <= dayCount
        ? new Date(month.getFullYear(), month.getMonth(), day)
        : null;
    }),
  );
}

/** Keeps the order of the list, so the newest check-in of a day comes first. */
export function groupByDay(checkIns: CheckIn[]): Map<string, CheckIn[]> {
  const days = new Map<string, CheckIn[]>();
  for (const checkIn of checkIns) {
    const key = toDayKey(new Date(checkIn.createdAt));
    days.set(key, [...(days.get(key) ?? []), checkIn]);
  }
  return days;
}

/** How often each feeling came up, most often first. */
export function countFeelings(checkIns: CheckIn[]): { feeling: Feeling; count: number }[] {
  const counts = new Map<Feeling, number>();
  for (const { feeling } of checkIns) counts.set(feeling, (counts.get(feeling) ?? 0) + 1);
  return [...counts]
    .map(([feeling, count]) => ({ feeling, count }))
    .sort((a, b) => b.count - a.count);
}
