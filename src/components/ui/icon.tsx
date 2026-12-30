import { Image } from 'react-native';

import type { ColorName } from '@/constants/themes';
import { useColors } from '@/providers/theme-context';

const ICONS = {
  bell: require('@/assets/images/icons/bell.png'),
  breathe: require('@/assets/images/icons/breathe.png'),
  calendar: require('@/assets/images/icons/calendar.png'),
  chat: require('@/assets/images/icons/chat.png'),
  check: require('@/assets/images/icons/check.png'),
  chevron: require('@/assets/images/icons/chevron.png'),
  eye: require('@/assets/images/icons/eye.png'),
  eyeOff: require('@/assets/images/icons/eye-off.png'),
  heart: require('@/assets/images/icons/heart.png'),
  home: require('@/assets/images/icons/home.png'),
  cloud: require('@/assets/images/icons/cloud.png'),
  help: require('@/assets/images/icons/help.png'),
  history: require('@/assets/images/icons/history.png'),
  journal: require('@/assets/images/icons/journal.png'),
  leaf: require('@/assets/images/icons/leaf.png'),
  leave: require('@/assets/images/icons/leave.png'),
  letter: require('@/assets/images/icons/letter.png'),
  lock: require('@/assets/images/icons/lock.png'),
  mail: require('@/assets/images/icons/mail.png'),
  moon: require('@/assets/images/icons/moon.png'),
  path: require('@/assets/images/icons/path.png'),
  pen: require('@/assets/images/icons/pen.png'),
  person: require('@/assets/images/icons/person.png'),
  plus: require('@/assets/images/icons/plus.png'),
  question: require('@/assets/images/icons/question.png'),
  send: require('@/assets/images/icons/send.png'),
  settings: require('@/assets/images/icons/settings.png'),
  theme: require('@/assets/images/icons/theme.png'),
  us: require('@/assets/images/icons/us.png'),
} as const;

export type IconName = keyof typeof ICONS;

type IconProps = {
  name: IconName;
  size?: number;
  color?: ColorName;
  /** A fixed colour instead, for icons on a pastel. */
  tintColor?: string;
};

/** Decorative: the text next to it carries the meaning. */
export function Icon({ name, size = 24, color = 'accent', tintColor }: IconProps) {
  const colors = useColors();
  return (
    <Image
      accessible={false}
      source={ICONS[name]}
      style={{ width: size, height: size, tintColor: tintColor ?? colors[color] }}
    />
  );
}
