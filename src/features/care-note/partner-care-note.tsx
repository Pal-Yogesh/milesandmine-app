import { useMutation } from '@tanstack/react-query';
import { useFocusEffect, useRouter } from 'expo-router';
import { useCallback, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import Animated, { ZoomIn } from 'react-native-reanimated';

import { AppText } from '@/components/ui/app-text';
import { Fonts, Motion, Paper, Spacing } from '@/constants/theme';
import { markCareNoteSeen, useCareNotes, type CareNote } from '@/features/care-note/care-note-api';
import { CareNotePaper } from '@/features/care-note/care-note-paper';
import { useOutbox } from '@/features/chat/outbox-store';
import { STICKERS } from '@/features/chat/stickers';
import type { Partner } from '@/features/pairing/use-pairing';

/** At the top of Home while the partner has a care note. */
export function PartnerCareNote({ partner }: { partner: Partner }) {
  const { data } = useCareNotes();
  if (!data?.theirs) return null;
  // A new note starts fresh, with its own answer buttons.
  return <Note key={data.theirs.id} note={data.theirs} partner={partner} />;
}

function Note({ note, partner }: { note: CareNote; partner: Partner }) {
  const router = useRouter();
  const send = useOutbox((state) => state.send);
  const [isHugSent, setIsHugSent] = useState(false);
  const { mutate: markSeen } = useMutation({ mutationFn: markCareNoteSeen });
  const isNew = note.seenAt === null;

  // Home stays mounted behind other tabs, so only being in front counts as seen.
  useFocusEffect(
    useCallback(() => {
      if (isNew) markSeen(note.id);
    }, [isNew, markSeen, note.id]),
  );

  return (
    <Animated.View entering={ZoomIn.duration(Motion.enter)}>
      <CareNotePaper title={`A care note from ${partner.partnerName}`} note={note}>
        <View style={styles.answers}>
          <Answer
            label={isHugSent ? 'Hug sent' : 'Send a hug'}
            disabled={isHugSent}
            onPress={() => {
              send(partner.coupleId, { text: STICKERS.hug.text, sticker: 'hug' });
              setIsHugSent(true);
            }}
          />
          <Answer label="Write back" onPress={() => router.navigate('/chat')} />
        </View>
      </CareNotePaper>
    </Animated.View>
  );
}

type AnswerProps = { label: string; disabled?: boolean; onPress: () => void };

function Answer({ label, disabled = false, onPress }: AnswerProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ disabled }}
      disabled={disabled}
      onPress={onPress}
      style={[styles.answer, disabled && styles.disabled]}>
      <AppText variant="caption" style={styles.answerText}>
        {label}
      </AppText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  answers: { flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.sm },
  answer: {
    flexGrow: 1,
    minHeight: 44,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: Spacing.md,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: Paper.ink,
  },
  disabled: { opacity: 0.5 },
  answerText: { fontFamily: Fonts.bodyStrong, color: Paper.ink },
});
