import type { PropsWithChildren } from 'react';
import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';

import { Radius, Spacing } from '@/constants/theme';
import { useColors } from '@/providers/theme-context';

/** The highlighted surface with soft light in one corner. Use it at most once per screen. */
export function HeroCard({ style, children }: PropsWithChildren<{ style?: StyleProp<ViewStyle> }>) {
  const colors = useColors();

  return (
    <View style={[styles.card, { backgroundColor: colors.hero }, style]}>
      <View style={[styles.light, { backgroundColor: colors.heroAccent }]} />
      <View style={[styles.light, styles.innerLight, { backgroundColor: colors.heroAccent }]} />
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  card: { gap: Spacing.sm, padding: Spacing.lg, borderRadius: Radius.lg, overflow: 'hidden' },
  light: {
    position: 'absolute',
    top: -90,
    right: -70,
    width: 220,
    height: 220,
    borderRadius: 110,
    opacity: 0.1,
  },
  innerLight: { top: -50, right: -30, width: 140, height: 140 },
});
