import { useState } from 'react';
import { StyleSheet, TextInput, View } from 'react-native';
import Animated, { ZoomIn } from 'react-native-reanimated';

import { AppText } from '@/components/ui/app-text';
import { Motion, Radius, Spacing } from '@/constants/theme';
import { formatDateInput } from '@/lib/date-input';
import { useTheme } from '@/providers/theme-context';

const PARTS = [
  { label: 'Day', letter: 'D', start: 0, length: 2 },
  { label: 'Month', letter: 'M', start: 2, length: 2 },
  { label: 'Year', letter: 'Y', start: 4, length: 4 },
] as const;

type BirthDateFieldProps = {
  /** As DD/MM/YYYY, possibly unfinished. */
  value: string;
  onChange: (value: string) => void;
  onSubmit: () => void;
  hasError: boolean;
};

/**
 * A box for every digit. One invisible input lies over all of them, so deleting, pasting,
 * autofill and screen readers work as in any other field.
 */
export function BirthDateField({ value, onChange, onSubmit, hasError }: BirthDateFieldProps) {
  const { colors, isDark } = useTheme();
  const [isFocused, setIsFocused] = useState(false);
  const digits = value.replace(/\D/g, '');

  function getBorderColor(index: number) {
    if (hasError) return colors.danger;
    return isFocused && index === digits.length ? colors.accent : colors.border;
  }

  return (
    <View>
      <View
        accessibilityElementsHidden
        importantForAccessibility="no-hide-descendants"
        style={styles.parts}>
        {PARTS.map(({ label, letter, start, length }) => (
          <View key={label} style={[styles.part, { flex: length }]}>
            <AppText variant="caption" color="textMuted">
              {label}
            </AppText>
            <View style={styles.boxes}>
              {Array.from({ length }, (_, offset) => {
                const index = start + offset;
                const digit = digits[index];
                return (
                  <View
                    key={index}
                    style={[
                      styles.box,
                      { backgroundColor: colors.surface, borderColor: getBorderColor(index) },
                    ]}>
                    {digit ? (
                      <Animated.View entering={ZoomIn.duration(Motion.press)}>
                        <AppText variant="title" maxFontSizeMultiplier={1.2}>
                          {digit}
                        </AppText>
                      </Animated.View>
                    ) : (
                      <AppText color="textMuted" maxFontSizeMultiplier={1.2}>
                        {letter}
                      </AppText>
                    )}
                  </View>
                );
              })}
            </View>
          </View>
        ))}
      </View>
      <TextInput
        accessibilityLabel="Date of birth"
        accessibilityHint="Day, month and year, as eight digits"
        keyboardType="number-pad"
        keyboardAppearance={isDark ? 'dark' : 'light'}
        autoComplete="birthdate-full"
        caretHidden
        value={value}
        onChangeText={(text) => onChange(formatDateInput(text))}
        onSubmitEditing={onSubmit}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        style={styles.input}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  parts: { flexDirection: 'row', gap: Spacing.md },
  part: { gap: Spacing.xs, alignItems: 'center' },
  boxes: { flexDirection: 'row', gap: Spacing.xs, alignSelf: 'stretch' },
  box: {
    flex: 1,
    height: 56,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: Radius.sm + Spacing.xs,
    borderWidth: 1,
  },
  // Tiny text keeps the cursor at the end, wherever the boxes are tapped.
  input: {
    ...StyleSheet.absoluteFill,
    padding: 0,
    fontSize: 1,
    color: 'transparent',
    backgroundColor: 'transparent',
  },
});
