export type Page<T> = { items: T[]; nextCursor: string | null };

/** Adds the paging cursor to a list endpoint. */
export function withCursor(path: string, cursor: string | null): string {
  return cursor ? `${path}?before=${encodeURIComponent(cursor)}` : path;
}
