export type Focus = 'couple' | 'breakup' | 'one-sided';

type FocusOption = {
  value: Focus;
  title: string;
  description: string;
};

export const FOCUS_OPTIONS: readonly FocusOption[] = [
  {
    value: 'couple',
    title: 'I’m in a relationship',
    description: 'A private space to share with your partner, near or far.',
  },
  {
    value: 'breakup',
    title: 'I’m getting over a breakup',
    description: 'Room to write, set boundaries and find your own pace.',
  },
  {
    value: 'one-sided',
    title: 'I have one-sided feelings',
    description: 'A kind, private place to make sense of them.',
  },
];
