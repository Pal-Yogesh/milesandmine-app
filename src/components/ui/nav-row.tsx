import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { Icon, type IconName } from '@/components/ui/icon';
import { PressableScale } from '@/components/ui/pressable-scale';
import { PastelInk, Pastels, Radius, Spacing } from '@/constants/theme';
import { useColors } from '@/providers/theme-context';

type NavRowProps = {
  icon: IconName;
  /** A pastel behind the icon, to tell rows apart at a glance. */
  tint?: keyof typeof Pastels;
  label: string;
  value?: string;
  onPress: () => void;
};

/** A tappable row that opens another screen. Group related ones in a `ListSection`. */
export function NavRow({ icon, tint, label, value, onPress }: NavRowProps) {
  const colors = useColors();

  return (
    <PressableScale
      accessibilityRole="button"
      accessibilityLabel={value ? `${label}. ${value}` : label}
      onPress={onPress}
      style={[styles.row, { backgroundColor: colors.surface }]}>
      <View style={[styles.icon, { backgroundColor: tint ? Pastels[tint] : colors.background }]}>
        <Icon name={icon} tintColor={tint && PastelInk} />
      </View>
      <View style={styles.copy}>
        <AppText variant="label">{label}</AppText>
        {value ? (
          <AppText variant="caption" color="textMuted">
            {value}
          </AppText>
        ) : null}
      </View>
      <Icon name="chevron" size={18} color="textMuted" />
    </PressableScale>
  );
}

const styles = StyleSheet.create({
  row: {
    flexGrow: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
    padding: Spacing.md,
    borderRadius: Radius.md,
  },
  icon: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  copy: { flex: 1, gap: 2 },
});
