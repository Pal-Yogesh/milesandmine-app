import { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withDelay,
  withTiming,
  ZoomIn,
} from 'react-native-reanimated';

import { AppText } from '@/components/ui/app-text';
import { Picture, type PictureName } from '@/components/ui/picture';
import { Spacing } from '@/constants/theme';

const REST_MS = 700;
const FLY_MS = 700;

type SentLetterProps = { picture?: PictureName; partnerName: string; onDone: () => void };

/** The envelope or another picture flies off, then the chat opens. The message itself is already on its way. */
export function SentLetter({ picture = 'letter', partnerName, onDone }: SentLetterProps) {
  const isMotionReduced = useReducedMotion();
  const flight = useSharedValue(0);

  useEffect(() => {
    if (!isMotionReduced) {
      const fly = withTiming(1, { duration: FLY_MS, easing: Easing.in(Easing.quad) });
      flight.set(withDelay(REST_MS, fly));
    }
    const timer = setTimeout(onDone, REST_MS + FLY_MS);
    return () => clearTimeout(timer);
  }, [flight, isMotionReduced, onDone]);

  const flying = useAnimatedStyle(() => {
    const value = flight.get();
    return {
      opacity: 1 - value,
      transform: [
        { translateX: 120 * value },
        { translateY: -320 * value },
        { rotate: `${14 * value}deg` },
        { scale: 1 - 0.5 * value },
      ],
    };
  });

  return (
    <View style={styles.stage}>
      <Animated.View style={flying}>
        <Animated.View entering={ZoomIn.duration(320)}>
          <Picture name={picture} size={168} />
        </Animated.View>
      </Animated.View>
      <AppText variant="title" accessibilityLiveRegion="polite" style={styles.text}>
        On its way to {partnerName}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  stage: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: Spacing.md },
  text: { textAlign: 'center' },
});
