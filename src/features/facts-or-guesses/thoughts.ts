import type { Idea } from '@/components/ui/idea-cards';
import type { PictureName } from '@/components/ui/picture';
import type { Pastels } from '@/constants/theme';

export type Box = 'fact' | 'guess';
export type Thought = { id: string; text: string; box: Box };

export const MAX_THOUGHT_LENGTH = 200;
export const MAX_THOUGHTS = 12;

type BoxCopy = {
  title: string;
  hint: string;
  /** Read aloud after a thought lands in the box. */
  added: string;
  picture: PictureName;
  tint: keyof typeof Pastels;
};

export const BOXES: Record<Box, BoxCopy> = {
  fact: {
    title: 'Fact',
    hint: 'I saw it or heard it',
    added: 'Added to facts',
    picture: 'magnifier',
    tint: 'sage',
  },
  guess: {
    title: 'Guess',
    hint: 'My mind filled it in',
    added: 'Added to guesses',
    picture: 'crystalBall',
    tint: 'lilac',
  },
};

/** Beginnings only: which box a thought belongs in is for the writer to decide. */
export const STARTERS = [
  'They have not replied since',
  'They are upset because',
  'They said',
  'It must mean',
] as const;

/** Other ways to see it. They stay open: a guess can also turn out to be right. */
export const OTHER_VIEWS: readonly Idea[] = [
  { text: 'They may be busy', picture: 'calendar' },
  { text: 'They may be tired', picture: 'night' },
  { text: 'It may not be about me', picture: 'rain' },
  { text: 'I do not know yet, and that is okay', picture: 'understand' },
];

const list = (title: string, thoughts: Thought[]) =>
  thoughts.length > 0 && [title, ...thoughts.map(({ text }) => `• ${text}`)].join('\n');

/** The page that is saved in the journal. */
export function toJournalPage(thoughts: Thought[], otherView: string): string {
  return [
    list(
      'What I know',
      thoughts.filter(({ box }) => box === 'fact'),
    ),
    list(
      'What I am guessing',
      thoughts.filter(({ box }) => box === 'guess'),
    ),
    otherView.trim() && `What else could be true\n${otherView.trim()}`,
  ]
    .filter(Boolean)
    .join('\n\n');
}
