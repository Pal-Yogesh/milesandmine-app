import { ActivityIndicator, Pressable, StyleSheet, type PressableProps } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { Colors, Radius, Spacing } from '@/constants/theme';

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
  const isDisabled = Boolean(disabled) || loading;
  const color = variant === 'primary' ? 'onAccent' : 'text';

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ disabled: isDisabled, busy: loading }}
      disabled={isDisabled}
      style={({ pressed }) => [
        styles.base,
        styles[variant],
        pressed && (variant === 'primary' ? styles.primaryPressed : styles.pressed),
        isDisabled && styles.disabled,
      ]}
      {...props}>
      {loading ? (
        <ActivityIndicator color={Colors[color]} />
      ) : (
        <AppText variant="label" color={color} style={styles.label}>
          {label}
        </AppText>
      )}
    </Pressable>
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
  primary: { backgroundColor: Colors.accent },
  outline: { borderWidth: 1, borderColor: Colors.border },
  text: {},
  primaryPressed: { backgroundColor: Colors.accentPressed },
  pressed: { backgroundColor: Colors.surface },
  disabled: { opacity: 0.6 },
  label: { textAlign: 'center' },
});
