import { parseDateInput } from '@/lib/date-input';

const MINIMUM_AGE = 18;

/** Converts DD/MM/YYYY to YYYY-MM-DD, or returns null if it is not a real past date. */
export function parseDateOfBirth(text: string): string | null {
  const isoDate = parseDateInput(text);
  return isoDate && Date.parse(isoDate) <= Date.now() ? isoDate : null;
}

/** Early feedback only. The server makes the real decision. */
export function isOldEnough(dateOfBirth: string): boolean {
  const now = new Date();
  const cutoff = `${now.getUTCFullYear() - MINIMUM_AGE}${now.toISOString().slice(4, 10)}`;
  return dateOfBirth <= cutoff;
}
