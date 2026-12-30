import { StyleSheet } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { LetterPaper } from '@/components/ui/letter-paper';
import { Fonts, Paper } from '@/constants/theme';

/** Words written with "Understand me": a small letter between the messages. */
export function NoteBubble({ text, title }: { text: string; title: string }) {
  return (
    <LetterPaper title={title} isSealed>
      <AppText style={styles.text}>{text}</AppText>
    </LetterPaper>
  );
}

const styles = StyleSheet.create({
  text: { fontFamily: Fonts.heading, color: Paper.ink },
});
