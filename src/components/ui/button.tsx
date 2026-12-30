import { ActivityIndicator, StyleSheet, type PressableProps } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { PressableScale } from '@/components/ui/pressable-scale';
import { Radius, Spacing } from '@/constants/theme';
import { useColors } from '@/providers/theme-context';

type ButtonProps = Omit<PressableProps, 'children' | 'style'> & {
  label: string;
  variant?: 'primary' | 'outline' | 'text';
  /** Shows a spinner and blocks presses, so a request cannot be sent twice. */
  loading?: boolean;
};

export function Button({
  label,
  variant = 'primary',
  loading = false,
  disabled,
  ...props
}: ButtonProps) {
  const colors = useColors();
  const isDisabled = Boolean(disabled) || loading;
  const color = variant === 'primary' ? 'onAccent' : 'text';

  return (
    <PressableScale
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ disabled: isDisabled, busy: loading }}
      disabled={isDisabled}
      style={[
        styles.base,
        variant === 'primary' && { backgroundColor: colors.accent },
        variant === 'outline' && { borderWidth: 1, borderColor: colors.border },
      ]}
      {...props}>
      {loading ? (
        <ActivityIndicator color={colors[color]} />
      ) : (
        <AppText
          variant="label"
          color={color}
          style={[styles.label, isDisabled && styles.disabledLabel]}>
          {label}
        </AppText>
      )}
    </PressableScale>
  );
}

const styles = StyleSheet.create({
  base: {
    minHeight: 54,
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
    borderRadius: Radius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: { textAlign: 'center' },
  disabledLabel: { opacity: 0.55 },
});
