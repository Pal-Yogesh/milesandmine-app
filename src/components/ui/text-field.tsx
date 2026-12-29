import { useState } from 'react';
import { StyleSheet, TextInput, View, type TextInputProps } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { Colors, Radius, Spacing, Typography } from '@/constants/theme';

type TextFieldProps = Omit<TextInputProps, 'style'> & {
  label: string;
  hint?: string;
  error?: string | null;
  /** For long writing. Use with `multiline`. */
  tall?: boolean;
};

export function TextField({
  label,
  hint,
  error,
  tall = false,
  onFocus,
  onBlur,
  ...props
}: TextFieldProps) {
  const [isFocused, setIsFocused] = useState(false);
  const message = error ?? hint;

  return (
    <View style={styles.container}>
      <AppText variant="caption">{label}</AppText>
      <TextInput
        accessibilityLabel={label}
        accessibilityHint={hint}
        placeholderTextColor={Colors.textMuted}
        selectionColor={Colors.accent}
        style={[
          styles.input,
          props.multiline && styles.multiline,
          tall && styles.tall,
          isFocused && styles.focused,
          error ? styles.invalid : null,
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
  input: {
    ...Typography.body,
    // A fixed line height misplaces the text vertically inside iOS inputs.
    lineHeight: undefined,
    minHeight: 54,
    paddingHorizontal: Spacing.md,
    borderRadius: Radius.md,
    borderWidth: 1,
    borderColor: Colors.border,
    backgroundColor: Colors.surface,
    color: Colors.text,
  },
  multiline: { minHeight: 112, paddingVertical: Spacing.md, textAlignVertical: 'top' },
  tall: { minHeight: 280 },
  focused: { borderColor: Colors.accent },
  invalid: { borderColor: Colors.danger },
});
