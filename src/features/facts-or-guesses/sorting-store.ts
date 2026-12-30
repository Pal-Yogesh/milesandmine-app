import { randomUUID } from 'expo-crypto';
import { create } from 'zustand';

import type { Box, Thought } from '@/features/facts-or-guesses/thoughts';

type SortingState = {
  /** The thought on the paper, not in a box yet. */
  draft: string;
  thoughts: Thought[];
  otherView: string;
  setDraft: (draft: string) => void;
  sortDraft: (box: Box) => void;
  move: (id: string) => void;
  remove: (id: string) => void;
  setOtherView: (otherView: string) => void;
  clear: () => void;
};

const EMPTY = { draft: '', thoughts: [], otherView: '' };

/** Kept while the app is open, so an interruption loses nothing. It is never sent to a partner. */
export const useSorting = create<SortingState>((set) => ({
  ...EMPTY,
  setDraft: (draft) => set({ draft }),
  sortDraft: (box) =>
    set(({ draft, thoughts }) => {
      const text = draft.trim();
      return text ? { draft: '', thoughts: [...thoughts, { id: randomUUID(), text, box }] } : {};
    }),
  move: (id) =>
    set(({ thoughts }) => ({
      thoughts: thoughts.map((thought) =>
        thought.id === id
          ? { ...thought, box: thought.box === 'fact' ? 'guess' : 'fact' }
          : thought,
      ),
    })),
  remove: (id) =>
    set(({ thoughts }) => ({ thoughts: thoughts.filter((thought) => thought.id !== id) })),
  setOtherView: (otherView) => set({ otherView }),
  clear: () => set(EMPTY),
}));
