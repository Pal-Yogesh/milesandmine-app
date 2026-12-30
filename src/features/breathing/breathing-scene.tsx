import { useEffect, useEffectEvent } from 'react';
import { Image, StyleSheet, View } from 'react-native';
import Animated, {
  cancelAnimation,
  Easing,
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';

import type { PhaseKind } from '@/features/breathing/rhythms';
import { useColors } from '@/providers/theme-context';

/** Circles inside each other fade towards the edge, which avoids a costly blur. */
const RINGS = [1, 0.82, 0.64] as const;
const REST = 0;
const FULL = 1;
const SETTLE_MS = 900;

type BreathingSceneProps = {
  size: number;
  /** Two faces that lean together, or one on its own. */
  isPair: boolean;
  /** Null while nobody is breathing along. */
  phase: PhaseKind | null;
  isPaused: boolean;
  secondsLeft: number;
  breath: number;
  breathCount: number;
};

/** The glow fills with each breath in, and the faces come closer. The dots count the breaths. */
export function BreathingScene({
  size,
  isPair,
  phase,
  isPaused,
  secondsLeft,
  breath,
  breathCount,
}: BreathingSceneProps) {
  const colors = useColors();
  const air = useSharedValue(REST);

  // Uses the seconds that are left, so a breath goes on from where it was paused.
  const follow = useEffectEvent(() => {
    if (isPaused) {
      cancelAnimation(air);
      return;
    }
    const target = phase === null || phase === 'out' ? REST : FULL;
    const duration = phase === null ? SETTLE_MS : secondsLeft * 1000;
    air.set(withTiming(target, { duration, easing: Easing.inOut(Easing.sin) }));
  });

  useEffect(() => follow(), [phase, isPaused, breath]);

  const glow = useAnimatedStyle(() => ({
    transform: [{ scale: interpolate(air.get(), [0, 1], [0.62, 1]) }],
  }));
  const lift = useAnimatedStyle(() => ({
    transform: [{ translateY: interpolate(air.get(), [0, 1], [0, -size * 0.04]) }],
  }));
  const left = useAnimatedStyle(() => ({
    transform: [
      { translateX: interpolate(air.get(), [0, 1], [-size * 0.05, size * 0.035]) },
      { rotate: `${interpolate(air.get(), [0, 1], [-4, 10])}deg` },
    ],
  }));
  const right = useAnimatedStyle(() => ({
    transform: [
      { translateX: interpolate(air.get(), [0, 1], [size * 0.05, -size * 0.035]) },
      { rotate: `${interpolate(air.get(), [0, 1], [4, -10])}deg` },
    ],
  }));
  const single = useAnimatedStyle(() => ({
    transform: [{ scale: interpolate(air.get(), [0, 1], [0.94, 1.08]) }],
  }));
  const heart = useAnimatedStyle(() => ({
    opacity: air.get(),
    transform: [{ scale: interpolate(air.get(), [0, 1], [0.4, 1]) }],
  }));

  const face = { width: size * 0.29, height: size * 0.29 };

  return (
    <View
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
      style={[styles.stage, { width: size, height: size }]}>
      <Animated.View style={[StyleSheet.absoluteFill, styles.glow, glow]}>
        {RINGS.map((scale) => (
          <View
            key={scale}
            style={[
              styles.ring,
              { backgroundColor: colors.glow, borderRadius: size / 2, transform: [{ scale }] },
            ]}
          />
        ))}
      </Animated.View>
      <BreathDots size={size} breath={breath} breathCount={breathCount} />
      <Animated.View style={[styles.group, lift]}>
        {isPair ? (
          <>
            <Animated.Image
              source={require('@/assets/images/heart-full.png')}
              style={[{ width: size * 0.12, height: size * 0.12 }, heart]}
            />
            <View style={styles.faces}>
              <Animated.Image
                source={require('@/assets/images/pictures/face-gold.png')}
                style={[face, left]}
              />
              <Animated.Image
                source={require('@/assets/images/pictures/face-rose.png')}
                style={[face, right]}
              />
            </View>
          </>
        ) : (
          <Animated.Image
            source={require('@/assets/images/pictures/face-gold.png')}
            style={[{ width: size * 0.36, height: size * 0.36 }, single]}
          />
        )}
        <Image
          source={require('@/assets/images/pictures/cloud.png')}
          style={{ width: size * 0.72, height: size * 0.36, marginTop: -size * 0.14 }}
        />
      </Animated.View>
    </View>
  );
}

type BreathDotsProps = Pick<BreathingSceneProps, 'size' | 'breath' | 'breathCount'>;

/** One dot per breath in a circle around the scene. A finished breath lights its dot. */
function BreathDots({ size, breath, breathCount }: BreathDotsProps) {
  const colors = useColors();
  const dot = breathCount > 20 ? 6 : 8;
  const radius = size / 2 - dot / 2;

  return Array.from({ length: breathCount }, (_, index) => {
    const angle = (index / breathCount) * Math.PI * 2 - Math.PI / 2;
    const isDone = index < breath;
    return (
      <View
        key={index}
        style={[
          styles.dot,
          {
            width: dot,
            height: dot,
            borderRadius: dot / 2,
            left: size / 2 + radius * Math.cos(angle) - dot / 2,
            top: size / 2 + radius * Math.sin(angle) - dot / 2,
            backgroundColor: isDone ? colors.accent : colors.border,
            opacity: isDone ? 1 : 0.4,
          },
        ]}
      />
    );
  });
}

const styles = StyleSheet.create({
  stage: { alignItems: 'center', justifyContent: 'center' },
  glow: { padding: 14 },
  ring: { ...StyleSheet.absoluteFill, opacity: 0.13 },
  dot: { position: 'absolute' },
  group: { alignItems: 'center' },
  faces: { flexDirection: 'row' },
});
