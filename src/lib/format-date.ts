/** "Mon, 15 Jun, 18:30" in the phone's language and time zone. */
export function formatDateTime(isoDateTime: string): string {
  return new Date(isoDateTime).toLocaleString(undefined, {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
  });
}

/** Formats YYYY-MM-DD without shifting it to another day in other time zones. */
export function formatDay(isoDate: string): string {
  return new Date(`${isoDate}T00:00:00Z`).toLocaleDateString(undefined, {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

/** "18:30" in the phone's own style. */
export function formatTime(isoDateTime: string): string {
  return new Date(isoDateTime).toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' });
}

/** "Mon, 15 Jun" in the phone's language and time zone. */
export function formatShortDay(isoDateTime: string): string {
  return new Date(isoDateTime).toLocaleDateString(undefined, {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
  });
}

/** "20:40" today, "tomorrow, 08:40", or "Fri, 1 Jan, 08:40". */
export function formatUntil(isoDateTime: string, now = new Date()): string {
  const tomorrow = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
  const day = new Date(isoDateTime).toDateString();
  if (day === now.toDateString()) return formatTime(isoDateTime);
  if (day === tomorrow.toDateString()) return `tomorrow, ${formatTime(isoDateTime)}`;
  return formatDateTime(isoDateTime);
}
