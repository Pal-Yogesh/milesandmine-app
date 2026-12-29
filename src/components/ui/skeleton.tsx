import { useEffect } from 'react';
import { StyleSheet, type DimensionValue } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';

import { Colors, Radius } from '@/constants/theme';

type SkeletonProps = {
  width?: DimensionValue;
  height: number;
  radius?: number;
};

/** Placeholder block for content that is still loading. Hidden from screen readers. */
export function Skeleton({ width = '100%', height, radius = Radius.sm }: SkeletonProps) {
  const opacity = useSharedValue(1);

  useEffect(() => {
    opacity.set(withRepeat(withTiming(0.45, { duration: 800 }), -1, true));
  }, [opacity]);

  const pulse = useAnimatedStyle(() => ({ opacity: opacity.get() }));

  return (
    <Animated.View
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
      style={[styles.block, { width, height, borderRadius: radius }, pulse]}
    />
  );
}

const styles = StyleSheet.create({
  block: { backgroundColor: Colors.surface },
});
