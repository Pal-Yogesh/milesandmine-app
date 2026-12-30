import type { PropsWithChildren } from 'react';
import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { Picture } from '@/components/ui/picture';
import { Paper, Radius, Spacing } from '@/constants/theme';

type LetterPaperProps = PropsWithChildren<{
  title: string;
  /** A wax seal in the corner, for words that are finished. */
  isSealed?: boolean;
}>;

/** A sheet of cream paper. It looks the same in every theme, so text on it uses the paper's ink. */
export function LetterPaper({ title, isSealed = false, children }: LetterPaperProps) {
  return (
    <View style={styles.paper}>
      <View style={styles.top}>
        <AppText variant="caption" style={styles.title}>
          {title}
        </AppText>
        {isSealed ? <Picture name="seal" size={36} /> : null}
      </View>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  paper: {
    minWidth: 220,
    gap: Spacing.sm,
    padding: Spacing.md,
    borderRadius: Radius.md,
    borderWidth: 1,
    borderColor: Paper.line,
    backgroundColor: Paper.background,
  },
  top: { flexDirection: 'row', alignItems: 'center', gap: Spacing.sm },
  title: { flex: 1, color: Paper.inkMuted },
});
