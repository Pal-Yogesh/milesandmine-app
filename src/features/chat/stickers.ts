import type { ImageSourcePropType } from 'react-native';

import type { Sticker } from '@/features/chat/chat-api';

type StickerOption = {
  label: string;
  /** Sent with the picture, for notifications and screen readers. */
  text: string;
  image: ImageSourcePropType;
};

/** The ids must match the backend list in `modules/messages/messages.schema.ts`. */
export const STICKERS: Record<Sticker, StickerOption> = {
  hug: {
    label: 'Hug',
    text: 'A big hug for you',
    image: require('@/assets/images/stickers/hug.png'),
  },
  kiss: {
    label: 'Kiss',
    text: 'A kiss for you',
    image: require('@/assets/images/stickers/kiss.png'),
  },
  love: {
    label: 'Love you',
    text: 'I love you',
    image: require('@/assets/images/stickers/love.png'),
  },
  'miss-you': {
    label: 'Miss you',
    text: 'I miss you',
    image: require('@/assets/images/stickers/miss-you.png'),
  },
  'good-morning': {
    label: 'Morning',
    text: 'Good morning, love',
    image: require('@/assets/images/stickers/good-morning.png'),
  },
  'good-night': {
    label: 'Night',
    text: 'Good night, love',
    image: require('@/assets/images/stickers/good-night.png'),
  },
};

export const STICKER_IDS = Object.keys(STICKERS) as Sticker[];
