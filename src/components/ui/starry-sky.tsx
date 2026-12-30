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

import { AmbientLights } from '@/components/ui/ambient-lights';
import { useColors } from '@/providers/theme-context';

/** Two groups that twinkle in turn, so many stars need only two animations. */
const GROUPS = [
  {
    duration: 2600,
    stars: [
      { left: '8%', top: '14%', size: 4 },
      { left: '30%', top: '7%', size: 3 },
      { left: '71%', top: '10%', size: 5 },
      { left: '91%', top: '31%', size: 3 },
      { left: '5%', top: '47%', size: 3 },
      { left: '86%', top: '58%', size: 4 },
      { left: '16%', top: '80%', size: 3 },
    ],
  },
  {
    duration: 3700,
    stars: [
      { left: '18%', top: '26%', size: 3 },
      { left: '52%', top: '11%', size: 3 },
      { left: '86%', top: '17%', size: 4 },
      { left: '95%', top: '45%', size: 3 },
      { left: '10%', top: '63%', size: 4 },
      { left: '92%', top: '76%', size: 3 },
      { left: '48%', top: '93%', size: 3 },
    ],
  },
] as const;

/** A quiet night sky that fills its parent. */
export function StarrySky({ hasLights = true }: { hasLights?: boolean }) {
  return (
    <View
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
      style={styles.sky}>
      {hasLights ? <AmbientLights /> : null}
      {GROUPS.map((group) => (
        <Stars key={group.duration} {...group} />
      ))}
    </View>
  );
}

function Stars({ duration, stars }: (typeof GROUPS)[number]) {
  const { glow } = useColors();
  const isMotionReduced = useReducedMotion();
  const light = useSharedValue(0.7);

  useEffect(() => {
    if (isMotionReduced) return;
    const fade = withTiming(0.2, { duration, easing: Easing.inOut(Easing.sin) });
    light.set(withRepeat(fade, -1, true));
  }, [duration, isMotionReduced, light]);

  const twinkle = useAnimatedStyle(() => ({ opacity: light.get() }));

  return (
    <Animated.View style={[StyleSheet.absoluteFill, twinkle]}>
      {stars.map(({ left, top, size }) => (
        <View
          key={left}
          style={[
            styles.star,
            { left, top, width: size, height: size, borderRadius: size / 2, backgroundColor: glow },
          ]}
        />
      ))}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  sky: { ...StyleSheet.absoluteFill, overflow: 'hidden', pointerEvents: 'none' },
  star: { position: 'absolute' },
});
