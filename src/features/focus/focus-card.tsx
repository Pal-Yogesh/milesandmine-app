import { Pressable, StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { Colors, Radius, Spacing } from '@/constants/theme';
import { FocusPicture } from '@/features/focus/focus-picture';
import type { Focus } from '@/features/focus/focus-options';

type FocusCardProps = {
  focus: Focus;
  title: string;
  description: string;
  selected: boolean;
  disabled: boolean;
  onPress: () => void;
};

export function FocusCard({
  focus,
  title,
  description,
  selected,
  disabled,
  onPress,
}: FocusCardProps) {
  return (
    <Pressable
      accessibilityRole="radio"
      accessibilityState={{ checked: selected, disabled }}
      accessibilityLabel={`${title}. ${description}`}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [
        styles.card,
        pressed && styles.pressed,
        selected && styles.selected,
      ]}>
      <FocusPicture focus={focus} />
      <View style={styles.copy}>
        <AppText variant="label">{title}</AppText>
        <AppText variant="caption" color="textMuted">
          {description}
        </AppText>
      </View>
      <View style={[styles.radio, selected && styles.radioSelected]}>
        {selected ? <View style={styles.radioDot} /> : null}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
    padding: Spacing.md,
    borderRadius: Radius.md,
    borderWidth: 1.5,
    borderColor: Colors.surface,
    backgroundColor: Colors.surface,
  },
  pressed: { borderColor: Colors.border },
  selected: { borderColor: Colors.accent },
  copy: { flex: 1, gap: Spacing.xs },
  radio: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 1.5,
    borderColor: Colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioSelected: { borderColor: Colors.accent },
  radioDot: { width: 11, height: 11, borderRadius: 5.5, backgroundColor: Colors.accent },
});
