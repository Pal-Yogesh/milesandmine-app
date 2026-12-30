import { useEffect } from 'react';
import { Image, StyleSheet, View } from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withRepeat,
  withSpring,
  withTiming,
} from 'react-native-reanimated';

const SIZE = 148;
/** Placed over the wick in the drawing. */
const FLAME = { width: 27, height: 36, left: (SIZE - 27) / 2, top: -6 } as const;

/** Its candle lights up when the date is complete. */
export function BirthdayCake({ isLit }: { isLit: boolean }) {
  const isMotionReduced = useReducedMotion();
  const light = useSharedValue(isLit ? 1 : 0);
  const flicker = useSharedValue(0);

  useEffect(() => {
    light.set(isLit ? withSpring(1, { damping: 9, stiffness: 160 }) : withTiming(0));
  }, [isLit, light]);

  useEffect(() => {
    if (isMotionReduced) return;
    const sway = withTiming(1, { duration: 700, easing: Easing.inOut(Easing.sin) });
    flicker.set(withRepeat(sway, -1, true));
  }, [isMotionReduced, flicker]);

  const flame = useAnimatedStyle(() => ({
    opacity: Math.min(1, Math.max(0, light.get())),
    transform: [
      { rotate: `${flicker.get() * 6 - 3}deg` },
      { scaleX: light.get() },
      { scaleY: light.get() * (0.94 + flicker.get() * 0.12) },
    ],
  }));

  return (
    <View
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
      style={styles.cake}>
      <Image source={require('@/assets/images/birthday/cake.png')} style={styles.picture} />
      <Animated.Image
        source={require('@/assets/images/birthday/flame.png')}
        style={[styles.flame, flame]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  cake: { width: SIZE, height: SIZE },
  picture: { width: SIZE, height: SIZE },
  flame: { position: 'absolute', ...FLAME, transformOrigin: 'bottom' },
});
