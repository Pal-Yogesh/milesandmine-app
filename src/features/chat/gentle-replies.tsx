import { StyleSheet, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';

import { AppText } from '@/components/ui/app-text';
import { PressableScale } from '@/components/ui/pressable-scale';
import { Motion, Spacing } from '@/constants/theme';
import type { MessageContent } from '@/features/chat/chat-api';
import { STICKERS } from '@/features/chat/stickers';
import { useColors } from '@/providers/theme-context';

const REPLIES: { label: string; content: MessageContent }[] = [
  { label: 'Send a hug', content: { text: STICKERS.hug.text, sticker: 'hug' } },
  { label: 'I am here', content: { text: 'I am here for you. Do you want to talk?' } },
  { label: 'Thank you', content: { text: 'Thank you for telling me.' } },
];

/** Kind first answers, shown while a partner's feeling or note is the latest message. */
export function GentleReplies({ onReply }: { onReply: (content: MessageContent) => void }) {
  const colors = useColors();

  return (
    <Animated.View entering={FadeInDown.duration(Motion.enter)}>
      <View style={styles.row}>
        {REPLIES.map(({ label, content }) => (
          <PressableScale
            key={label}
            accessibilityRole="button"
            accessibilityLabel={`Reply: ${label}`}
            onPress={() => onReply(content)}
            style={[
              styles.reply,
              { borderColor: colors.accent, backgroundColor: colors.background },
            ]}>
            <AppText variant="caption" color="accent">
              {label}
            </AppText>
          </PressableScale>
        ))}
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.sm, paddingTop: Spacing.sm },
  reply: {
    minHeight: 44,
    justifyContent: 'center',
    paddingHorizontal: Spacing.md,
    borderRadius: 22,
    borderWidth: 1,
  },
});
