import type { PropsWithChildren } from 'react';
import type { StyleProp, ViewStyle } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';

import { Motion } from '@/constants/theme';

type RevealProps = PropsWithChildren<{
  /** Position on the screen. Later items follow a moment after earlier ones. */
  index?: number;
  style?: StyleProp<ViewStyle>;
}>;

/** Fades content in with a short upward slide when it first appears. */
export function Reveal({ index = 0, style, children }: RevealProps) {
  return (
    <Animated.View
      entering={FadeInDown.duration(Motion.enter).delay(index * Motion.stagger)}
      style={style}>
      {children}
    </Animated.View>
  );
}
