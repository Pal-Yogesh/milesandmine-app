import { StyleSheet, View } from 'react-native';

import { Spacing } from '@/constants/theme';
import { useColors } from '@/providers/theme-context';

/** How far someone is in a flow with one question per step. `step` starts at 0. */
export function StepProgress({ step, count }: { step: number; count: number }) {
  const colors = useColors();

  return (
    <View
      accessible
      accessibilityRole="progressbar"
      accessibilityLabel={`Step ${step + 1} of ${count}`}
      style={styles.progress}>
      {Array.from({ length: count }, (_, index) => (
        <View
          key={index}
          style={[
            styles.segment,
            { backgroundColor: index <= step ? colors.accent : colors.surface },
          ]}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  progress: { flexDirection: 'row', gap: Spacing.sm, marginBottom: Spacing.sm },
  segment: { flex: 1, height: 4, borderRadius: 2 },
});
