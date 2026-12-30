import type { IconName } from '@/components/ui/icon';
import type { Pastels } from '@/constants/theme';

export type PhaseKind = 'in' | 'hold' | 'out';
export type Phase = { kind: PhaseKind; seconds: number };
export type RhythmId = 'calm' | 'even' | 'sleep';

type Rhythm = {
  id: RhythmId;
  name: string;
  hint: string;
  icon: IconName;
  tint: keyof typeof Pastels;
  phases: readonly Phase[];
};

/** Calm comes first: it has no breath-holding, which some people find uncomfortable. */
export const RHYTHMS: readonly Rhythm[] = [
  {
    id: 'calm',
    name: 'Calm',
    hint: 'In 4, out 6',
    icon: 'leaf',
    tint: 'sage',
    phases: [
      { kind: 'in', seconds: 4 },
      { kind: 'out', seconds: 6 },
    ],
  },
  {
    id: 'even',
    name: 'Even',
    hint: 'In 5, out 5',
    icon: 'breathe',
    tint: 'sky',
    phases: [
      { kind: 'in', seconds: 5 },
      { kind: 'out', seconds: 5 },
    ],
  },
  {
    id: 'sleep',
    name: 'Sleepy',
    hint: 'In 4, hold 7,\nout 8',
    icon: 'moon',
    tint: 'lilac',
    phases: [
      { kind: 'in', seconds: 4 },
      { kind: 'hold', seconds: 7 },
      { kind: 'out', seconds: 8 },
    ],
  },
];

export const PHASE_LABELS: Record<PhaseKind, string> = {
  in: 'Breathe in',
  hold: 'Hold softly',
  out: 'Breathe out',
};

export const LENGTHS: readonly { value: number; label: string }[] = [
  { value: 1, label: '1 min' },
  { value: 3, label: '3 min' },
  { value: 5, label: '5 min' },
];

/** Whole breaths only, so a session never stops halfway through one. */
export function countBreaths(phases: readonly Phase[], minutes: number) {
  const breathSeconds = phases.reduce((total, { seconds }) => total + seconds, 0);
  return Math.round((minutes * 60) / breathSeconds);
}
