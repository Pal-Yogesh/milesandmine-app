import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

import type { Gesture, Hours } from '@/features/care-note/care-note-options';
import { apiRequest } from '@/lib/api-client';
import { useRefetchOnFocus } from '@/lib/use-refetch-on-focus';

export type CareNote = {
  id: string;
  text: string;
  gesture: Gesture | null;
  createdAt: string;
  expiresAt: string;
  seenAt: string | null;
};

/** What each partner has shared, while it lasts. */
type CareNotes = { mine: CareNote | null; theirs: CareNote | null };

export type CareNoteInput = { id: string; text: string; gesture: Gesture | null; hours: Hours };

const careNotesKey = ['couple', 'care-notes'] as const;

/** Runs only while the app is open. It also takes a note away soon after its time is over. */
const POLL_MS = 60_000;

export function useCareNotes(isEnabled = true) {
  const notes = useQuery({
    queryKey: careNotesKey,
    queryFn: ({ signal }) => apiRequest<CareNotes>('/couple/care-notes', { signal }),
    enabled: isEnabled,
    refetchInterval: POLL_MS,
  });
  useRefetchOnFocus(notes.refetch, isEnabled);
  return notes;
}

const shareCareNote = (input: CareNoteInput) =>
  apiRequest<CareNote>('/couple/care-notes', { method: 'POST', body: input });

const withdrawCareNote = (id: string) =>
  apiRequest<null>(`/couple/care-notes/${id}/revoke`, { method: 'POST' });

export const markCareNoteSeen = (id: string) =>
  apiRequest<null>(`/couple/care-notes/${id}/seen`, { method: 'POST' });

/** Puts my new note, or null, in place at once. The partner's note stays as it was. */
function useSetMine() {
  const queryClient = useQueryClient();
  return async (mine: CareNote | null) => {
    // A poll that started earlier must not overwrite the newer answer.
    await queryClient.cancelQueries({ queryKey: careNotesKey });
    queryClient.setQueryData<CareNotes>(careNotesKey, (notes) => ({
      theirs: notes?.theirs ?? null,
      mine,
    }));
  };
}

export function useShareCareNote() {
  const setMine = useSetMine();
  return useMutation({ mutationFn: shareCareNote, onSuccess: (note) => setMine(note) });
}

export function useWithdrawCareNote() {
  const setMine = useSetMine();
  return useMutation({ mutationFn: withdrawCareNote, onSuccess: () => setMine(null) });
}
