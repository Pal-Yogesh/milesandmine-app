import type { SharedFeeling } from '@/features/chat/chat-api';
import { describeFeeling, NEEDS, type CheckIn } from '@/features/check-in/check-in-api';

type Included = { need: boolean; note: boolean };

/** A copy with only the parts the person chose. The check-in itself stays private. */
export function toSharedFeeling(checkIn: CheckIn, included: Included): SharedFeeling {
  return {
    feeling: checkIn.feeling,
    intensity: checkIn.intensity,
    need: included.need ? checkIn.need : null,
    note: included.note && checkIn.note ? checkIn.note : null,
  };
}

export const getNeedLabel = (need: SharedFeeling['need']) =>
  NEEDS.find(({ value }) => value === need)?.label;

/** The whole card in words, for notifications and screen readers. */
export function toFeelingText(shared: SharedFeeling): string {
  const need = getNeedLabel(shared.need);
  return [
    `I feel ${describeFeeling(shared).toLowerCase()}.`,
    need ? `What might help: ${need.toLowerCase()}.` : null,
    shared.note,
  ]
    .filter(Boolean)
    .join(' ');
}
