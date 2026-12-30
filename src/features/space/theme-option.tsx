import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { Icon } from '@/components/ui/icon';
import { PressableScale } from '@/components/ui/pressable-scale';
import { Radius, Spacing } from '@/constants/theme';
import type { Theme } from '@/constants/themes';
import { useColors } from '@/providers/theme-context';

type ThemeOptionProps = { theme: Theme; isSelected: boolean; onPress: () => void };

export function ThemeOption({ theme, isSelected, onPress }: ThemeOptionProps) {
  const colors = useColors();
  const { background, hero, accent } = theme.colors;

  return (
    <PressableScale
      accessibilityRole="radio"
      accessibilityLabel={`${theme.name}. ${theme.description}`}
      accessibilityState={{ checked: isSelected }}
      onPress={onPress}
      style={[
        styles.option,
        { backgroundColor: colors.surface, borderColor: isSelected ? colors.accent : colors.surface },
      ]}>
      <View style={[styles.swatch, { backgroundColor: background, borderColor: colors.border }]}>
        <View style={[styles.dot, { backgroundColor: hero }]} />
        <View style={[styles.dot, styles.overlap, { backgroundColor: accent }]} />
      </View>
      <View style={styles.copy}>
        <AppText variant="label">{theme.name}</AppText>
        <AppText variant="caption" color="textMuted">
          {theme.description}
        </AppText>
      </View>
      {isSelected ? <Icon name="check" size={22} /> : null}
    </PressableScale>
  );
}

const styles = StyleSheet.create({
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
    padding: Spacing.md,
    borderRadius: Radius.md,
    borderWidth: 1.5,
  },
  swatch: {
    width: 60,
    height: 44,
    borderRadius: 22,
    borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  dot: { width: 24, height: 24, borderRadius: 12 },
  overlap: { marginLeft: -8 },
  copy: { flex: 1, gap: 2 },
});
