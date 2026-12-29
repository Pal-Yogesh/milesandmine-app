export type WritingKind = 'journal' | 'letters';

type KindCopy = {
  title: string;
  intro: string;
  empty: string;
  newLabel: string;
  editorTitle: string;
  editorIntro: string;
  placeholder: string;
};

export const WRITING_KINDS: Record<WritingKind, KindCopy> = {
  journal: {
    title: 'Journal',
    intro: 'Write as it comes. Nobody else in the app can read this.',
    empty: 'Your first page is waiting whenever you are.',
    newLabel: 'Write a page',
    editorTitle: 'Journal page',
    editorIntro: 'Only for you.',
    placeholder: 'Start anywhere…',
  },
  letters: {
    title: 'Unsent letters',
    intro: 'Say what you need to say to someone. Miles & Mine never sends these.',
    empty: 'A letter you start here stays here.',
    newLabel: 'Write a letter',
    editorTitle: 'Unsent letter',
    editorIntro: 'This stays here. There is no send button.',
    placeholder: 'Dear you…',
  },
};

/** Falls back to the journal when a link carries an unknown kind. */
export function toWritingKind(value: string): WritingKind {
  return value === 'letters' ? 'letters' : 'journal';
}
