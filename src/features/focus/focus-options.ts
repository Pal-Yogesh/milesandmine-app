import type { ImageSourcePropType } from 'react-native';

import { Pastels } from '@/constants/theme';

export type Focus = 'couple' | 'breakup' | 'one-sided';

export type FocusOption = {
  value: Focus;
  title: string;
  description: string;
  picture: ImageSourcePropType;
  tint: string;
};

export const FOCUS_OPTIONS: readonly FocusOption[] = [
  {
    value: 'couple',
    title: 'I’m in a relationship',
    description: 'A private space to share with your partner, near or far.',
    picture: require('@/assets/images/focus/couple.png'),
    tint: Pastels.rose,
  },
  {
    value: 'breakup',
    title: 'I’m getting over a breakup',
    description: 'Room to write, set boundaries and find your own pace.',
    picture: require('@/assets/images/focus/breakup.png'),
    tint: Pastels.sage,
  },
  {
    value: 'one-sided',
    title: 'I have one-sided feelings',
    description: 'A kind, private place to make sense of them.',
    picture: require('@/assets/images/focus/one-sided.png'),
    tint: Pastels.lilac,
  },
];
