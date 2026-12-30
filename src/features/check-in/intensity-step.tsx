import { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';

import { AppText } from '@/components/ui/app-text';
import { Button } from '@/components/ui/button';
import { Intro } from '@/components/ui/intro';
import { PressableScale } from '@/components/ui/pressable-scale';
import { Spacing } from '@/constants/theme';
import {
  describeFeeling,
  FEELINGS,
  INTENSITIES,
  type Feeling,
} from '@/features/check-in/check-in-api';
import { FeelingFace } from '@/features/check-in/feeling-face';
import { useColors } from '@/providers/theme-context';

const FACE_SIZE = 160;

type IntensityStepProps = {
  feeling: Feeling;
  value: number | null;
  onChange: (intensity: number) => void;
  onNext: () => void;
  onChangeFeeling: () => void;
};

/** The face grows with the strength of the feeling. */
export function IntensityStep({
  feeling,
  value,
  onChange,
  onNext,
  onChangeFeeling,
}: IntensityStepProps) {
  const colors = useColors();
  const name = FEELINGS.find((option) => option.value === feeling)?.label;
  const scale = useSharedValue(0.7);

  useEffect(() => {
    scale.set(withSpring(0.6 + 0.08 * (value ?? 2), { damping: 12 }));
  }, [scale, value]);

  const faceStyle = useAnimatedStyle(() => ({ transform: [{ scale: scale.get() }] }));

  return (
    <>
      <Intro title="How strong is it?" />
      <View style={styles.picture}>
        <Animated.View style={faceStyle}>
          <FeelingFace feeling={feeling} size={FACE_SIZE} />
        </Animated.View>
        <AppText variant="title" accessibilityLiveRegion="polite">
          {value ? describeFeeling({ feeling, intensity: value }) : name}
        </AppText>
      </View>

      <View accessibilityRole="radiogroup" accessibilityLabel="Strength" style={styles.scale}>
        {INTENSITIES.map((option) => {
          const isFilled = value !== null && option.value <= value;
          const size = 18 + option.value * 5;
          return (
            <PressableScale
              key={option.value}
              accessibilityRole="radio"
              accessibilityLabel={option.label}
              accessibilityState={{ checked: option.value === value }}
              onPress={() => onChange(option.value)}
              style={styles.step}>
              <View
                style={{
                  width: size,
                  height: size,
                  borderRadius: size / 2,
                  borderWidth: 1.5,
                  borderColor: isFilled ? colors.accent : colors.border,
                  backgroundColor: isFilled ? colors.accent : colors.surface,
                }}
              />
            </PressableScale>
          );
        })}
      </View>
      <View style={styles.ends}>
        <AppText variant="caption" color="textMuted">
          A little
        </AppText>
        <AppText variant="caption" color="textMuted">
          Extremely
        </AppText>
      </View>

      <Button label="Next" disabled={value === null} onPress={onNext} />
      <Button label="Choose another feeling" variant="text" onPress={onChangeFeeling} />
    </>
  );
}

const styles = StyleSheet.create({
  picture: { alignItems: 'center', gap: Spacing.sm, marginBottom: Spacing.sm },
  scale: { flexDirection: 'row' },
  step: { flex: 1, height: 52, alignItems: 'center', justifyContent: 'center' },
  ends: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: -Spacing.md,
    marginBottom: Spacing.sm,
  },
});
