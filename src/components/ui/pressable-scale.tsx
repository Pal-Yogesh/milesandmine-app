import { Pressable, type PressableProps, type StyleProp, type ViewStyle } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';

import { Motion } from '@/constants/theme';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

const PRESSED_SCALE = 0.98;
const PRESSED_OPACITY = 0.85;

type PressableScaleProps = Omit<PressableProps, 'style'> & { style?: StyleProp<ViewStyle> };

/** The press feedback used by everything tappable: it settles slightly under the finger. */
export function PressableScale({ style, onPressIn, onPressOut, ...props }: PressableScaleProps) {
  const pressed = useSharedValue(0);

  const feedback = useAnimatedStyle(() => ({
    opacity: 1 - (1 - PRESSED_OPACITY) * pressed.get(),
    transform: [{ scale: 1 - (1 - PRESSED_SCALE) * pressed.get() }],
  }));

  return (
    <AnimatedPressable
      onPressIn={(event) => {
        pressed.set(withTiming(1, { duration: Motion.press }));
        onPressIn?.(event);
      }}
      onPressOut={(event) => {
        pressed.set(withTiming(0, { duration: Motion.press }));
        onPressOut?.(event);
      }}
      style={[style, feedback]}
      {...props}
    />
  );
}
