import { useMutation } from '@tanstack/react-query';
import { useState } from 'react';
import { KeyboardAvoidingView, Modal, Pressable, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AppText } from '@/components/ui/app-text';
import { Button } from '@/components/ui/button';
import { ErrorText } from '@/components/ui/error-text';
import { PressableScale } from '@/components/ui/pressable-scale';
import { TextField } from '@/components/ui/text-field';
import { ContentWidth, Radius, Spacing } from '@/constants/theme';
import {
  deleteMessage,
  editMessage,
  MAX_MESSAGE_LENGTH,
  REACTIONS,
  reactToMessage,
} from '@/features/chat/chat-api';
import { useOutbox } from '@/features/chat/outbox-store';
import type { ChatItem } from '@/features/chat/use-chat';
import { useColors } from '@/providers/theme-context';

type MessageActionsProps = { item: ChatItem; userId: string; onClose: () => void };

/** The sheet for one message. Changes show up through the live chat. */
export function MessageActions({ item, userId, onClose }: MessageActionsProps) {
  const colors = useColors();
  const insets = useSafeAreaInsets();

  return (
    <Modal transparent animationType="slide" onRequestClose={onClose}>
      <KeyboardAvoidingView behavior="padding" style={styles.fill}>
        <Pressable accessibilityLabel="Close" onPress={onClose} style={styles.fill} />
        <View
          style={[
            styles.sheet,
            { backgroundColor: colors.background, borderColor: colors.border },
            { paddingBottom: insets.bottom + Spacing.md },
          ]}>
          {item.delivery === 'sent' ? (
            <SentActions item={item} userId={userId} onClose={onClose} />
          ) : (
            <OutgoingActions item={item} onClose={onClose} />
          )}
          <Button label="Close" variant="text" onPress={onClose} />
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

function OutgoingActions({ item, onClose }: Omit<MessageActionsProps, 'userId'>) {
  const { retry, remove } = useOutbox();
  if (item.delivery === 'sending') return <AppText>This message is on its way.</AppText>;

  return (
    <>
      <AppText>This message was not sent.</AppText>
      <Button
        label="Try again"
        onPress={() => {
          retry(item.id);
          onClose();
        }}
      />
      <Button
        label="Remove it"
        variant="outline"
        onPress={() => {
          remove([item.id]);
          onClose();
        }}
      />
    </>
  );
}

function SentActions({ item, userId, onClose }: MessageActionsProps) {
  const colors = useColors();
  const [step, setStep] = useState<'menu' | 'edit' | 'delete'>('menu');
  const [text, setText] = useState(item.text ?? '');
  const react = useMutation({ mutationFn: reactToMessage, onSuccess: onClose });
  const edit = useMutation({ mutationFn: editMessage, onSuccess: onClose });
  const remove = useMutation({ mutationFn: deleteMessage, onSuccess: onClose });
  const myReaction = item.reactions[userId];

  if (step === 'edit') {
    return (
      <>
        <TextField
          label="Edit message"
          value={text}
          onChangeText={setText}
          maxLength={MAX_MESSAGE_LENGTH}
          multiline
          autoFocus
        />
        <ErrorText error={edit.error} />
        <Button
          label="Save"
          disabled={!text.trim()}
          loading={edit.isPending}
          onPress={() => edit.mutate({ id: item.id, text })}
        />
      </>
    );
  }

  if (step === 'delete') {
    return (
      <>
        <AppText>Delete this message for both of you? You cannot get it back.</AppText>
        <ErrorText error={remove.error} />
        <Button
          label="Delete for both"
          loading={remove.isPending}
          onPress={() => remove.mutate(item.id)}
        />
      </>
    );
  }

  return (
    <>
      <View style={styles.reactions}>
        {REACTIONS.map((reaction) => {
          const isMine = reaction === myReaction;
          return (
            <PressableScale
              key={reaction}
              accessibilityRole="button"
              accessibilityLabel={isMine ? `Remove ${reaction}` : `React with ${reaction}`}
              accessibilityState={{ selected: isMine }}
              disabled={react.isPending}
              onPress={() => react.mutate({ id: item.id, reaction: isMine ? null : reaction })}
              style={[
                styles.reaction,
                { backgroundColor: colors.surface },
                { borderColor: isMine ? colors.accent : colors.surface },
              ]}>
              <AppText variant="title">{reaction}</AppText>
            </PressableScale>
          );
        })}
      </View>
      <ErrorText error={react.error} />
      {item.authorId === userId ? (
        <>
          {item.sticker || item.feeling ? null : (
            <Button label="Edit" variant="outline" onPress={() => setStep('edit')} />
          )}
          <Button label="Delete" variant="outline" onPress={() => setStep('delete')} />
        </>
      ) : null}
    </>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
  sheet: {
    width: '100%',
    maxWidth: ContentWidth.narrow,
    alignSelf: 'center',
    gap: Spacing.md,
    padding: Spacing.lg,
    borderWidth: 1,
    borderBottomWidth: 0,
    borderTopLeftRadius: Radius.lg,
    borderTopRightRadius: Radius.lg,
  },
  reactions: { flexDirection: 'row', justifyContent: 'space-between' },
  reaction: {
    width: 50,
    height: 50,
    borderRadius: 25,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
