import { useRouter } from 'expo-router';
import { useRef, useState } from 'react';
import { Image, StyleSheet, TextInput, View } from 'react-native';

import { Icon } from '@/components/ui/icon';
import { PressableScale } from '@/components/ui/pressable-scale';
import { Radius, Spacing, Typography } from '@/constants/theme';
import { MAX_MESSAGE_LENGTH } from '@/features/chat/chat-api';
import { LovePanel } from '@/features/chat/love-panel';
import { HEART } from '@/features/chat/message-look';
import { useOutbox } from '@/features/chat/outbox-store';
import { STICKERS } from '@/features/chat/stickers';
import { useTheme } from '@/providers/theme-context';

const HEART_DELAY_MS = 600;

export function Composer({ coupleId, partnerName }: { coupleId: string; partnerName: string }) {
  const { colors, isDark } = useTheme();
  const { draft, setDraft, send } = useOutbox();
  const [isPanelOpen, setIsPanelOpen] = useState(false);
  const router = useRouter();
  const lastSentAt = useRef(0);
  const text = draft.trim();

  function sendText() {
    send(coupleId, { text });
    setDraft('');
    lastSentAt.current = Date.now();
  }

  /** The heart takes the place of Send, so a quick second tap on Send must not send one. */
  function sendHeart() {
    if (Date.now() - lastSentAt.current > HEART_DELAY_MS) send(coupleId, { text: HEART });
  }

  return (
    <View style={styles.container}>
      {isPanelOpen ? (
        <LovePanel
          onSticker={(sticker) => {
            send(coupleId, { text: STICKERS[sticker].text, sticker });
            setIsPanelOpen(false);
          }}
          onFeeling={() => {
            setIsPanelOpen(false);
            router.push('/check-in');
          }}
          onNote={() => {
            setIsPanelOpen(false);
            router.push('/understand-me');
          }}
          onThanks={() => {
            setIsPanelOpen(false);
            router.push('/thank-you');
          }}
          onStarter={(starter) => {
            setDraft(starter);
            setIsPanelOpen(false);
          }}
        />
      ) : null}

      <View style={styles.row}>
        <PressableScale
          accessibilityRole="button"
          accessibilityLabel="Stickers and ideas"
          accessibilityState={{ expanded: isPanelOpen }}
          onPress={() => setIsPanelOpen(!isPanelOpen)}
          style={[styles.button, { backgroundColor: colors.surface }]}>
          <Icon name="theme" />
        </PressableScale>
        <TextInput
          accessibilityLabel="Message"
          placeholder={`Write to ${partnerName}`}
          placeholderTextColor={colors.textMuted}
          selectionColor={colors.accent}
          keyboardAppearance={isDark ? 'dark' : 'light'}
          value={draft}
          onChangeText={setDraft}
          maxLength={MAX_MESSAGE_LENGTH}
          multiline
          style={[
            styles.input,
            { color: colors.text, backgroundColor: colors.surface, borderColor: colors.border },
          ]}
        />
        {text ? (
          <PressableScale
            accessibilityRole="button"
            accessibilityLabel="Send"
            onPress={sendText}
            style={[styles.button, { backgroundColor: colors.accent }]}>
            <Icon name="send" color="onAccent" />
          </PressableScale>
        ) : (
          <PressableScale
            accessibilityRole="button"
            accessibilityLabel="Send a heart"
            onPress={sendHeart}
            style={[styles.button, { backgroundColor: colors.surface }]}>
            <Image
              accessible={false}
              source={require('@/assets/images/heart-full.png')}
              style={styles.heart}
            />
          </PressableScale>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { gap: Spacing.sm, paddingTop: Spacing.sm },
  row: { flexDirection: 'row', alignItems: 'flex-end', gap: Spacing.sm },
  button: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  heart: { width: 26, height: 26 },
  input: {
    ...Typography.body,
    // A fixed line height misplaces the text vertically inside iOS inputs.
    lineHeight: undefined,
    flex: 1,
    minWidth: 0,
    minHeight: 48,
    maxHeight: 140,
    paddingVertical: Spacing.sm + 3,
    paddingHorizontal: Spacing.md,
    borderRadius: Radius.lg,
    borderWidth: 1,
  },
});
