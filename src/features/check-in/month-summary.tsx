import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { SectionTitle } from '@/components/ui/section-title';
import { Spacing } from '@/constants/theme';
import { countFeelings } from '@/features/check-in/calendar';
import { FEELINGS, type CheckIn } from '@/features/check-in/check-in-api';
import { FeelingFace } from '@/features/check-in/feeling-face';
import { useColors } from '@/providers/theme-context';

/** Which feelings came up. Only counts: nothing here is good, bad or a goal. */
export function MonthSummary({ checkIns }: { checkIns: CheckIn[] }) {
  const colors = useColors();

  return (
    <View>
      <SectionTitle title="What came up" />
      <View style={styles.feelings}>
        {countFeelings(checkIns).map(({ feeling, count }) => {
          const label = FEELINGS.find(({ value }) => value === feeling)?.label;
          const times = count === 1 ? 'once' : `${count} times`;
          return (
            <View
              key={feeling}
              accessible
              accessibilityLabel={`${label}, ${times}`}
              style={[styles.feeling, { backgroundColor: colors.surface }]}>
              <FeelingFace feeling={feeling} size={32} />
              <View>
                <AppText variant="caption">{label}</AppText>
                <AppText variant="caption" color="textMuted">
                  {times}
                </AppText>
              </View>
            </View>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  feelings: { flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.sm },
  feeling: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    paddingVertical: Spacing.sm,
    paddingLeft: Spacing.sm,
    paddingRight: Spacing.md,
    borderRadius: 28,
  },
});
