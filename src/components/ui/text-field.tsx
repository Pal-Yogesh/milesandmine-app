import { useState, type ReactNode, type Ref } from 'react';
import {
  StyleSheet,
  TextInput,
  View,
  type TextInputInstance,
  type TextInputProps,
} from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { Icon, type IconName } from '@/components/ui/icon';
import { Radius, Spacing, Typography } from '@/constants/theme';
import { useTheme } from '@/providers/theme-context';

export type TextFieldProps = Omit<TextInputProps, 'style'> & {
  label: string;
  hint?: string;
  error?: string | null;
  /** For long writing. Use with `multiline`. */
  tall?: boolean;
  icon?: IconName;
  /** A control at the end of the field. */
  trailing?: ReactNode;
  ref?: Ref<TextInputInstance>;
};

export function TextField({
  label,
  hint,
  error,
  tall = false,
  icon,
  trailing,
  onFocus,
  onBlur,
  ...props
}: TextFieldProps) {
  const { colors, isDark } = useTheme();
  const [isFocused, setIsFocused] = useState(false);
  const message = error ?? hint;
  const activeBorder = isFocused ? colors.accent : colors.border;

  return (
    <View style={styles.container}>
      <AppText variant="caption">{label}</AppText>
      <View
        style={[
          styles.field,
          {
            backgroundColor: colors.surface,
            borderColor: error ? colors.danger : activeBorder,
          },
        ]}>
        {icon ? (
          <View style={styles.icon}>
            <Icon name={icon} size={20} color={isFocused ? 'accent' : 'textMuted'} />
          </View>
        ) : null}
        <TextInput
          accessibilityLabel={label}
          accessibilityHint={hint}
          placeholderTextColor={colors.textMuted}
          selectionColor={colors.accent}
          keyboardAppearance={isDark ? 'dark' : 'light'}
          style={[
            styles.input,
            { color: colors.text },
            props.multiline && styles.multiline,
            tall && styles.tall,
          ]}
          onFocus={(event) => {
            setIsFocused(true);
            onFocus?.(event);
          }}
          onBlur={(event) => {
            setIsFocused(false);
            onBlur?.(event);
          }}
          {...props}
        />
        {trailing}
      </View>
      {message ? (
        <AppText
          variant="caption"
          color={error ? 'danger' : 'textMuted'}
          accessibilityLiveRegion="polite">
          {message}
        </AppText>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { gap: Spacing.xs },
  field: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: Radius.md,
    borderWidth: 1,
    overflow: 'hidden',
  },
  icon: { paddingLeft: Spacing.md },
  input: {
    ...Typography.body,
    flex: 1,
    // A fixed line height misplaces the text vertically inside iOS inputs.
    lineHeight: undefined,
    minHeight: 52,
    paddingHorizontal: Spacing.md,
  },
  multiline: { minHeight: 112, paddingVertical: Spacing.md, textAlignVertical: 'top' },
  tall: { minHeight: 280 },
});
