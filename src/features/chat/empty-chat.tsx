import { Image, StyleSheet } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { Button } from '@/components/ui/button';
import { Reveal } from '@/components/ui/reveal';
import { Spacing } from '@/constants/theme';
import { STICKERS } from '@/features/chat/stickers';

type EmptyChatProps = { partnerName: string; onSendHug: () => void };

export function EmptyChat({ partnerName, onSendHug }: EmptyChatProps) {
  return (
    <Reveal style={styles.container}>
      <Image accessible={false} source={STICKERS.hug.image} style={styles.picture} />
      <AppText variant="title" style={styles.centered}>
        This is where your story goes
      </AppText>
      <AppText color="textMuted" style={styles.centered}>
        Only you and {partnerName} can read it.
      </AppText>
      <Button label="Send the first hug" onPress={onSendHug} />
    </Reveal>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.sm + 4,
    padding: Spacing.lg,
  },
  picture: { width: 160, height: 160 },
  centered: { textAlign: 'center' },
});
