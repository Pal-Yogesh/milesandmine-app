import { StyleSheet, TextInput, type TextInputProps } from 'react-native';

import { Fonts, Paper, Typography } from '@/constants/theme';

type PaperInputProps = Omit<TextInputProps, 'style' | 'accessibilityLabel'> & {
  accessibilityLabel: string;
  minHeight?: number;
};

/** Writing directly on a `LetterPaper`, without a box around it. */
export function PaperInput({ minHeight = 48, ...props }: PaperInputProps) {
  return (
    <TextInput
      placeholderTextColor={Paper.inkMuted}
      selectionColor={Paper.ink}
      keyboardAppearance="light"
      multiline
      style={[styles.input, { minHeight }]}
      {...props}
    />
  );
}

const styles = StyleSheet.create({
  input: {
    ...Typography.body,
    fontFamily: Fonts.heading,
    // A fixed line height misplaces the text vertically inside iOS inputs.
    lineHeight: undefined,
    alignSelf: 'stretch',
    paddingHorizontal: 0,
    paddingVertical: 4,
    color: Paper.ink,
    textAlignVertical: 'top',
  },
});
