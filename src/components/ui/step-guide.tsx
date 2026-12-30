import { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';

import { AppText } from '@/components/ui/app-text';
import { Picture, type PictureName } from '@/components/ui/picture';
import { Spacing } from '@/constants/theme';

const FLOAT_MS = 1800;

type StepGuideProps = { picture: PictureName; title: string; hint: string };

/** A softly floating picture beside the question of this step. */
export function StepGuide({ picture, title, hint }: StepGuideProps) {
  const lift = useSharedValue(0);

  useEffect(() => {
    const float = withTiming(-6, { duration: FLOAT_MS, easing: Easing.inOut(Easing.sin) });
    lift.set(withRepeat(float, -1, true));
  }, [lift]);

  const floating = useAnimatedStyle(() => ({ transform: [{ translateY: lift.get() }] }));

  return (
    <View style={styles.row}>
      <Animated.View style={floating}>
        <Picture name={picture} size={72} />
      </Animated.View>
      <View style={styles.copy}>
        <AppText variant="display" accessibilityRole="header">
          {title}
        </AppText>
        <AppText variant="caption" color="textMuted">
          {hint}
        </AppText>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: Spacing.md },
  copy: { flex: 1 },
});
