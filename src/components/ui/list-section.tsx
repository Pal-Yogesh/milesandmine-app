import { Children, type ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { Radius, Spacing } from '@/constants/theme';
import { useColors } from '@/providers/theme-context';

/** A titled group of `NavRow`s in one card. */
export function ListSection({ title, children }: { title: string; children: ReactNode }) {
  const colors = useColors();

  return (
    <View style={styles.section}>
      <AppText variant="label" color="textMuted" accessibilityRole="header">
        {title}
      </AppText>
      <View style={[styles.card, { backgroundColor: colors.surface }]}>
        {Children.toArray(children).map((child, index) => (
          <View key={index}>
            {index > 0 ? (
              <View style={[styles.divider, { backgroundColor: colors.background }]} />
            ) : null}
            {child}
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  section: { gap: Spacing.sm },
  card: { borderRadius: Radius.lg, overflow: 'hidden' },
  divider: { height: 1, marginLeft: 76 },
});
