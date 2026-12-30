import type { Idea } from '@/components/ui/idea-cards';

export const THANKS_LEAD = 'Thank you for';
export const MAX_THANKS_LENGTH = 300;

/** Small, everyday things. Nothing here compares or keeps count. */
export const THANKS_IDEAS: readonly Idea[] = [
  { text: 'listening to me', picture: 'talk' },
  { text: 'making me laugh', picture: 'feelings' },
  { text: 'being patient with me', picture: 'cup' },
  { text: 'calling me today', picture: 'phone' },
  { text: 'always being there', picture: 'hug' },
  { text: 'just being you', picture: 'understand' },
];

/** "Thank you for listening to me." An ending that is already there stays. */
export function toThanks(reason: string): string {
  const clean = reason.trim();
  return `${THANKS_LEAD} ${clean}${/[.!?…]$/.test(clean) ? '' : '.'}`;
}
