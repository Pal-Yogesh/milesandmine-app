import { Image } from 'react-native';

const PICTURES = {
  angry: require('@/assets/images/feelings/angry.png'),
  breathe: require('@/assets/images/pictures/breathe.png'),
  calendar: require('@/assets/images/pictures/calendar.png'),
  candle: require('@/assets/images/pictures/candle.png'),
  care: require('@/assets/images/pictures/care.png'),
  careNote: require('@/assets/images/pictures/care-note.png'),
  crystalBall: require('@/assets/images/pictures/crystal-ball.png'),
  cup: require('@/assets/images/pictures/cup.png'),
  daisy: require('@/assets/images/pictures/daisy.png'),
  feelings: require('@/assets/images/feelings/happy.png'),
  hopeful: require('@/assets/images/feelings/hopeful.png'),
  hug: require('@/assets/images/stickers/hug.png'),
  hurt: require('@/assets/images/feelings/sad.png'),
  journal: require('@/assets/images/pictures/journal.png'),
  letter: require('@/assets/images/pictures/letter.png'),
  lonely: require('@/assets/images/feelings/lonely.png'),
  magnifier: require('@/assets/images/pictures/magnifier.png'),
  missYou: require('@/assets/images/stickers/miss-you.png'),
  morning: require('@/assets/images/stickers/good-morning.png'),
  night: require('@/assets/images/stickers/good-night.png'),
  phone: require('@/assets/images/pictures/phone.png'),
  rain: require('@/assets/images/pictures/rain.png'),
  rose: require('@/assets/images/pictures/rose.png'),
  seal: require('@/assets/images/pictures/seal.png'),
  sorting: require('@/assets/images/pictures/sorting.png'),
  sunflower: require('@/assets/images/pictures/sunflower.png'),
  talk: require('@/assets/images/pictures/talk.png'),
  thanks: require('@/assets/images/pictures/thanks.png'),
  thoughts: require('@/assets/images/pictures/thoughts.png'),
  tulip: require('@/assets/images/pictures/tulip.png'),
  understand: require('@/assets/images/pictures/understand.png'),
  unsure: require('@/assets/images/feelings/confused.png'),
  worried: require('@/assets/images/feelings/anxious.png'),
} as const;

export type PictureName = keyof typeof PICTURES;

/** A small full-colour drawing. Decorative: the text next to it carries the meaning. */
export function Picture({ name, size }: { name: PictureName; size: number }) {
  return (
    <Image accessible={false} source={PICTURES[name]} style={{ width: size, height: size }} />
  );
}
