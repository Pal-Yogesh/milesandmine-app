import { useEffect, useState } from 'react';
import { Image, StyleSheet, View } from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withDelay,
  withTiming,
} from 'react-native-reanimated';

const RISE_MS = 2200;
/** Old messages must not set off hearts when the chat opens. Allows for a phone clock that is off. */
const FRESH_MS = 30_000;

const HEARTS = [
  { left: '12%', size: 26, delay: 0, sway: 14 },
  { left: '28%', size: 38, delay: 220, sway: -18 },
  { left: '44%', size: 22, delay: 90, sway: 20 },
  { left: '56%', size: 44, delay: 380, sway: -12 },
  { left: '70%', size: 28, delay: 160, sway: 16 },
  { left: '84%', size: 34, delay: 300, sway: -20 },
] as const;

/** Hearts that rise once over the chat. Give it the message id as `key` to run again. */
export function FloatingHearts({ sentAt }: { sentAt: string }) {
  const isMotionReduced = useReducedMotion();
  const [isFresh] = useState(() => Date.now() - new Date(sentAt).getTime() < FRESH_MS);

  if (!isFresh || isMotionReduced) return null;

  return (
    <View
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
      style={styles.stage}>
      {HEARTS.map((heart) => (
        <Heart key={heart.left} {...heart} />
      ))}
    </View>
  );
}

function Heart({ left, size, delay, sway }: (typeof HEARTS)[number]) {
  const progress = useSharedValue(0);

  useEffect(() => {
    const rise = withTiming(1, { duration: RISE_MS, easing: Easing.out(Easing.quad) });
    progress.set(withDelay(delay, rise));
  }, [progress, delay]);

  const style = useAnimatedStyle(() => {
    const value = progress.get();
    return {
      opacity: Math.min(1, value * 8) * (1 - value),
      transform: [
        { translateY: -420 * value },
        { translateX: sway * Math.sin(value * Math.PI * 2) },
        { scale: 0.6 + 0.4 * value },
      ],
    };
  });

  return (
    <Animated.View style={[styles.heart, { left }, style]}>
      <Image
        source={require('@/assets/images/heart-full.png')}
        style={{ width: size, height: size }}
      />
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  stage: { ...StyleSheet.absoluteFill, overflow: 'hidden', pointerEvents: 'none' },
  heart: { position: 'absolute', bottom: 40 },
});
