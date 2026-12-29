import { useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';

import { AppText } from '@/components/ui/app-text';
import { Button } from '@/components/ui/button';
import { Intro } from '@/components/ui/intro';
import { Screen } from '@/components/ui/screen';
import { Colors } from '@/constants/theme';

/** A longer breath out than in. No breath-holding, which some people find uncomfortable. */
const PHASES = [
  { label: 'Breathe in', seconds: 4, scale: 1 },
  { label: 'Breathe out', seconds: 6, scale: 0.55 },
] as const;

const REST_SCALE = 0.55;
const CIRCLE_SIZE = 240;

export function BreathingScreen() {
  /** Null while stopped. Even steps breathe in, odd steps breathe out. */
  const [step, setStep] = useState<number | null>(null);
  const phase = step === null ? null : PHASES[step % PHASES.length];
  const scale = useSharedValue<number>(REST_SCALE);

  useEffect(() => {
    const duration = (phase?.seconds ?? 1) * 1000;
    scale.set(
      withTiming(phase?.scale ?? REST_SCALE, { duration, easing: Easing.inOut(Easing.quad) }),
    );
    if (!phase) return;

    const timer = setTimeout(() => setStep((current) => (current ?? 0) + 1), duration);
    return () => clearTimeout(timer);
    // `step` restarts the timer for every breath.
  }, [phase, step, scale]);

  const circleStyle = useAnimatedStyle(() => ({ transform: [{ scale: scale.get() }] }));

  return (
    <Screen hasHeader>
      <Intro title="A breathing pause">
        Follow the circle for as long as you like. Stop at any time if it does not feel good.
      </Intro>
      <View style={styles.stage}>
        <Animated.View style={[styles.circle, circleStyle]} />
        <View style={styles.label} accessibilityLiveRegion="polite">
          <AppText variant="wordmark" color="onAccent">
            {phase?.label ?? 'Ready'}
          </AppText>
        </View>
      </View>
      <Button
        label={phase ? 'Stop' : 'Start'}
        variant={phase ? 'outline' : 'primary'}
        onPress={() => setStep(phase ? null : 0)}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  stage: { flex: 1, minHeight: CIRCLE_SIZE, alignItems: 'center', justifyContent: 'center' },
  circle: {
    width: CIRCLE_SIZE,
    height: CIRCLE_SIZE,
    borderRadius: CIRCLE_SIZE / 2,
    backgroundColor: Colors.accent,
  },
  label: { position: 'absolute' },
});
