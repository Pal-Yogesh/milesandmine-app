import type { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { Spacing } from '@/constants/theme';

/** Heading and explanation at the top of a screen. */
export function Intro({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <View style={styles.container}>
      <AppText variant="display" accessibilityRole="header">
        {title}
      </AppText>
      {children ? <AppText color="textMuted">{children}</AppText> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { gap: Spacing.sm, marginBottom: Spacing.sm },
});
