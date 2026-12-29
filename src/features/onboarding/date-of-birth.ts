const MINIMUM_AGE = 18;

/** Adds the slashes while typing: "02041995" becomes "02/04/1995". */
export function formatDateInput(text: string): string {
  const digits = text.replace(/\D/g, '').slice(0, 8);
  return [digits.slice(0, 2), digits.slice(2, 4), digits.slice(4)].filter(Boolean).join('/');
}

/** Converts DD/MM/YYYY to YYYY-MM-DD, or returns null if it is not a real past date. */
export function parseDateInput(text: string): string | null {
  const match = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(text);
  if (!match) return null;

  const isoDate = `${match[3]}-${match[2]}-${match[1]}`;
  const date = new Date(`${isoDate}T00:00:00Z`);
  const exists = !Number.isNaN(date.getTime()) && date.toISOString().startsWith(isoDate);
  return exists && isoDate >= '1900-01-01' && date.getTime() <= Date.now() ? isoDate : null;
}

/** Early feedback only. The server makes the real decision. */
export function isOldEnough(dateOfBirth: string): boolean {
  const now = new Date();
  const cutoff = `${now.getUTCFullYear() - MINIMUM_AGE}${now.toISOString().slice(4, 10)}`;
  return dateOfBirth <= cutoff;
}
