import { useEffect } from 'react';
import { StyleSheet } from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';

import { AppText } from '@/components/ui/app-text';
import { Fonts, Paper, Radius, Spacing } from '@/constants/theme';
import type { Box } from '@/features/facts-or-guesses/thoughts';

const FLY_MS = 420;

/** A copy of the thought that drops from the paper into its box. Use a new `key` each time. */
export function FlyingThought({ text, box }: { text: string; box: Box }) {
  const isMotionReduced = useReducedMotion();
  const flight = useSharedValue(0);

  useEffect(() => {
    flight.set(withTiming(1, { duration: FLY_MS, easing: Easing.in(Easing.quad) }));
  }, [flight]);

  const flying = useAnimatedStyle(() => {
    const value = flight.get();
    return {
      opacity: 1 - value,
      transform: [
        { translateX: (box === 'fact' ? -80 : 80) * value },
        { translateY: 170 * value },
        { scale: 1 - 0.6 * value },
      ],
    };
  });

  if (isMotionReduced) return null;

  return (
    <Animated.View
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
      style={[styles.note, flying]}>
      <AppText numberOfLines={2} style={styles.text}>
        {text}
      </AppText>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  note: {
    position: 'absolute',
    top: 40,
    left: Spacing.md,
    right: Spacing.md,
    zIndex: 1,
    padding: Spacing.md,
    borderRadius: Radius.sm,
    borderWidth: 1,
    borderColor: Paper.line,
    backgroundColor: Paper.background,
    pointerEvents: 'none',
  },
  text: { fontFamily: Fonts.heading, color: Paper.ink },
});
