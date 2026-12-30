import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { Intro } from '@/components/ui/intro';
import { PressableScale } from '@/components/ui/pressable-scale';
import { Reveal } from '@/components/ui/reveal';
import { Radius, Spacing } from '@/constants/theme';
import { FEELINGS, type Feeling } from '@/features/check-in/check-in-api';
import { FeelingFace } from '@/features/check-in/feeling-face';
import { useColors } from '@/providers/theme-context';

type FeelingStepProps = { value: Feeling | null; onChange: (feeling: Feeling) => void };

/** Choosing a face moves straight on to the next question. */
export function FeelingStep({ value, onChange }: FeelingStepProps) {
  const colors = useColors();

  return (
    <>
      <Intro title="How are you feeling?">Pick the closest one. Only you can see this.</Intro>
      <View style={styles.grid}>
        {FEELINGS.map((feeling, index) => (
          <Reveal key={feeling.value} index={index / 2} style={styles.item}>
            <PressableScale
              accessibilityRole="button"
              accessibilityLabel={feeling.label}
              onPress={() => onChange(feeling.value)}
              style={[
                styles.tile,
                {
                  backgroundColor: colors.surface,
                  borderColor: feeling.value === value ? colors.accent : colors.surface,
                },
              ]}>
              <FeelingFace feeling={feeling.value} size={40} />
              <AppText variant="label" numberOfLines={1} adjustsFontSizeToFit style={styles.label}>
                {feeling.label}
              </AppText>
            </PressableScale>
          </Reveal>
        ))}
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: Spacing.sm + 4,
  },
  item: { width: '48%' },
  tile: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    paddingVertical: Spacing.sm + 4,
    paddingHorizontal: Spacing.sm,
    borderRadius: Radius.lg,
    borderWidth: 1.5,
  },
  label: { flex: 1 },
});
