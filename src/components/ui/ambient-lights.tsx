import { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';

import { useColors } from '@/providers/theme-context';

const DRIFT_MS = 7000;
const DRIFT_DISTANCE = 26;
const LIGHT_SIZE = 320;
/** Circles inside each other fade towards the edge, which avoids a costly blur. */
const RINGS = [1, 0.76, 0.54, 0.34] as const;
const RING_OPACITY = 0.045;

/** Two soft lights that slowly drift towards each other behind the content. */
export function AmbientLights() {
  const isMotionReduced = useReducedMotion();
  const progress = useSharedValue(0);

  useEffect(() => {
    if (isMotionReduced) return;
    const drift = withTiming(1, { duration: DRIFT_MS, easing: Easing.inOut(Easing.sin) });
    progress.set(withRepeat(drift, -1, true));
  }, [isMotionReduced, progress]);

  const first = useAnimatedStyle(() => ({
    transform: [
      { translateX: progress.get() * DRIFT_DISTANCE },
      { translateY: progress.get() * DRIFT_DISTANCE },
    ],
  }));
  const second = useAnimatedStyle(() => ({
    transform: [
      { translateX: progress.get() * -DRIFT_DISTANCE },
      { translateY: progress.get() * -DRIFT_DISTANCE },
    ],
  }));

  return (
    <View
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
      style={styles.stage}>
      <Animated.View style={[styles.light, styles.first, first]}>
        <Light />
      </Animated.View>
      <Animated.View style={[styles.light, styles.second, second]}>
        <Light />
      </Animated.View>
    </View>
  );
}

function Light() {
  const { glow } = useColors();
  return RINGS.map((scale) => (
    <View
      key={scale}
      style={[styles.ring, { backgroundColor: glow, transform: [{ scale }] }]}
    />
  ));
}

const styles = StyleSheet.create({
  stage: { ...StyleSheet.absoluteFill, overflow: 'hidden', pointerEvents: 'none' },
  light: { position: 'absolute', width: LIGHT_SIZE, height: LIGHT_SIZE },
  first: { top: -120, left: -130 },
  second: { bottom: -110, right: -140 },
  ring: { ...StyleSheet.absoluteFill, borderRadius: LIGHT_SIZE / 2, opacity: RING_OPACITY },
});
