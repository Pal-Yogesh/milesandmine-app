import type { Idea } from '@/components/ui/idea-cards';
import type { PictureName } from '@/components/ui/picture';

export type Gesture = 'hug' | 'call' | 'quiet' | 'drink';

export const MAX_NOTE_LENGTH = 200;

/** Requests only. None of them says why, so nothing private slips out. */
export const NOTE_IDEAS: readonly Idea[] = [
  { text: 'It is a hard day. Please be gentle with me.', picture: 'rain' },
  { text: 'I need some quiet. I am not upset with you.', picture: 'night' },
  { text: 'A kind word would help today.', picture: 'talk' },
  { text: 'Could you check on me later?', picture: 'phone' },
];

type GestureOption = {
  value: Gesture;
  label: string;
  /** How the partner reads it on the note. */
  wish: string;
  picture: PictureName;
};

export const GESTURES: readonly GestureOption[] = [
  { value: 'hug', label: 'A hug', wish: 'A hug would help', picture: 'hug' },
  { value: 'call', label: 'A call', wish: 'A call would help', picture: 'phone' },
  { value: 'quiet', label: 'Quiet', wish: 'Quiet time would help', picture: 'night' },
  { value: 'drink', label: 'Tea', wish: 'A warm drink would help', picture: 'cup' },
];

export const DURATIONS = [
  { value: 3, label: '3 h' },
  { value: 12, label: '12 h' },
  { value: 24, label: '1 day' },
  { value: 72, label: '3 days' },
] as const;

export type Hours = (typeof DURATIONS)[number]['value'];
