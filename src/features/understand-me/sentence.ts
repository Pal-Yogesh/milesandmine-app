import type { Idea } from '@/components/ui/idea-cards';
import type { PictureName } from '@/components/ui/picture';
import type { Pastels } from '@/constants/theme';

export const PART_IDS = ['feel', 'because', 'need', 'request'] as const;

export type PartId = (typeof PART_IDS)[number];
export type Parts = Record<PartId, string>;

export const EMPTY_PARTS: Parts = { feel: '', because: '', need: '', request: '' };

export const MAX_PART_LENGTH = 300;

type PartCopy = {
  lead: string;
  hint: string;
  placeholder: string;
  picture: PictureName;
  tint: keyof typeof Pastels;
  ideas: readonly Idea[];
};

/** The ideas name a feeling, an event or a wish. None of them says what the other person did wrong. */
export const PARTS: Record<PartId, PartCopy> = {
  feel: {
    lead: 'I feel…',
    hint: 'One or two words are enough.',
    placeholder: 'a little lonely',
    picture: 'understand',
    tint: 'rose',
    ideas: [
      { text: 'lonely', picture: 'lonely' },
      { text: 'worried', picture: 'worried' },
      { text: 'hurt', picture: 'hurt' },
      { text: 'angry', picture: 'angry' },
      { text: 'unsure', picture: 'unsure' },
      { text: 'hopeful', picture: 'hopeful' },
    ],
  },
  because: {
    lead: 'because…',
    hint: 'Say what happened, as a camera would have seen it.',
    placeholder: 'we have not talked much this week',
    picture: 'thoughts',
    tint: 'sky',
    ideas: [
      { text: 'we have not talked much this week', picture: 'missYou' },
      { text: 'today was heavy', picture: 'rain' },
      { text: 'our plans changed', picture: 'calendar' },
      { text: 'I have a lot on my mind', picture: 'thoughts' },
    ],
  },
  need: {
    lead: 'I need…',
    hint: 'Something that would help you, big or small.',
    placeholder: 'some time with you',
    picture: 'care',
    tint: 'lilac',
    ideas: [
      { text: 'some time with you', picture: 'hug' },
      { text: 'to be heard', picture: 'talk' },
      { text: 'a little space tonight', picture: 'night' },
      { text: 'some reassurance', picture: 'care' },
    ],
  },
  request: {
    lead: 'Could we…',
    hint: 'A small question they can say yes or no to.',
    placeholder: 'talk for ten minutes tonight',
    picture: 'talk',
    tint: 'sage',
    ideas: [
      { text: 'talk for ten minutes tonight', picture: 'cup' },
      { text: 'plan a call this week', picture: 'phone' },
      { text: 'take a break and talk tomorrow', picture: 'morning' },
      { text: 'spend an evening without phones', picture: 'candle' },
    ],
  },
};

/** People may end a part with a full stop. The sentence brings its own. */
const clean = (part: string) => part.trim().replace(/[.?!…\s]+$/, '');

export const isBlank = (parts: Parts) => PART_IDS.every((id) => !clean(parts[id]));

/** Puts the filled parts together. Any of them may be missing. */
export function toSentence(parts: Parts): string {
  const feel = clean(parts.feel);
  const because = clean(parts.because);
  const need = clean(parts.need);
  const request = clean(parts.request);

  return [
    feel && `I feel ${feel}${because ? ` because ${because}` : ''}.`,
    !feel && because && `Something is on my mind: ${because}.`,
    need && `I need ${need}.`,
    request && `Could we ${request}?`,
  ]
    .filter(Boolean)
    .join(' ');
}
