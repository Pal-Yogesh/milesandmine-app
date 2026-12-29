import { Pressable, StyleSheet } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { Colors, Radius, Spacing } from '@/constants/theme';

type NavRowProps = { label: string; value: string; onPress: () => void };

/** A tappable card that opens another screen. */
export function NavRow({ label, value, onPress }: NavRowProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${label}. ${value}`}
      onPress={onPress}
      style={({ pressed }) => [styles.row, pressed && styles.pressed]}>
      <AppText variant="label">{label}</AppText>
      <AppText variant="caption" color="textMuted">
        {value}
      </AppText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    gap: Spacing.xs,
    padding: Spacing.md,
    borderRadius: Radius.md,
    borderWidth: 1,
    borderColor: Colors.surface,
    backgroundColor: Colors.surface,
  },
  pressed: { borderColor: Colors.border },
});
