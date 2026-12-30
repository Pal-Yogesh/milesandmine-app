import { create } from 'zustand';

import { EMPTY_PARTS, type PartId, type Parts } from '@/features/understand-me/sentence';

type DraftState = {
  parts: Parts;
  /** The full text once it was changed by hand. Null means it follows the parts. */
  editedText: string | null;
  setPart: (id: PartId, value: string) => void;
  setEditedText: (text: string) => void;
  clear: () => void;
};

/** Kept while the app is open, so leaving the screen or a failed save loses nothing. */
export const useDraft = create<DraftState>((set) => ({
  parts: EMPTY_PARTS,
  editedText: null,
  setPart: (id, value) =>
    set(({ parts }) => ({ parts: { ...parts, [id]: value }, editedText: null })),
  setEditedText: (editedText) => set({ editedText }),
  clear: () => set({ parts: EMPTY_PARTS, editedText: null }),
}));
