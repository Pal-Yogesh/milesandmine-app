import { useInfiniteQuery, useQuery } from '@tanstack/react-query';

import type { WritingKind } from '@/features/writing/writing-kinds';
import { apiRequest } from '@/lib/api-client';
import { withCursor, type Page } from '@/lib/page';

export type Entry = {
  id: string;
  text: string;
  prompt: string;
  createdAt: string;
  updatedAt: string;
};

export const entriesKey = (kind: WritingKind) => ['writing', kind] as const;
const entryKey = (kind: WritingKind, id: string) => ['writing-entry', kind, id] as const;

export const createEntry = (kind: WritingKind, input: { text: string; prompt: string }) =>
  apiRequest<Entry>(`/writing/${kind}`, { method: 'POST', body: input });

export const updateEntry = (kind: WritingKind, id: string, text: string) =>
  apiRequest<Entry>(`/writing/${kind}/${id}`, { method: 'PATCH', body: { text } });

export const deleteEntry = (kind: WritingKind, id: string) =>
  apiRequest<null>(`/writing/${kind}/${id}`, { method: 'DELETE' });

export function useEntries(kind: WritingKind) {
  return useInfiniteQuery({
    queryKey: entriesKey(kind),
    queryFn: ({ pageParam, signal }) =>
      apiRequest<Page<Entry>>(withCursor(`/writing/${kind}`, pageParam), { signal }),
    initialPageParam: null as string | null,
    getNextPageParam: (page) => page.nextCursor,
  });
}

/** Never cached: an editor must start from the latest saved text. */
export function useEntry(kind: WritingKind, id: string) {
  return useQuery({
    queryKey: entryKey(kind, id),
    queryFn: ({ signal }) => apiRequest<Entry>(`/writing/${kind}/${id}`, { signal }),
    gcTime: 0,
    staleTime: Infinity,
    refetchOnWindowFocus: false,
  });
}
