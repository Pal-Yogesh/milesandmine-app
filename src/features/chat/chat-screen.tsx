import { useMutation } from '@tanstack/react-query';
import { useCallback, useState } from 'react';
import { FlatList, KeyboardAvoidingView, StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { Intro } from '@/components/ui/intro';
import { QueryStatus } from '@/components/ui/query-status';
import { Screen } from '@/components/ui/screen';
import { ContentWidth, Spacing } from '@/constants/theme';
import { reactToMessage } from '@/features/chat/chat-api';
import { ChatBackground } from '@/features/chat/chat-background';
import { ChatHeader } from '@/features/chat/chat-header';
import { Composer } from '@/features/chat/composer';
import { EmptyChat } from '@/features/chat/empty-chat';
import { FloatingHearts } from '@/features/chat/floating-hearts';
import { GentleReplies } from '@/features/chat/gentle-replies';
import { MessageActions } from '@/features/chat/message-actions';
import { MessageBubble } from '@/features/chat/message-bubble';
import { HEART, isLoving } from '@/features/chat/message-look';
import { useOutbox } from '@/features/chat/outbox-store';
import { STICKERS } from '@/features/chat/stickers';
import { useChat, type ChatItem } from '@/features/chat/use-chat';
import { useChatNotifications } from '@/features/notifications/use-chat-notifications';
import { ConnectCard } from '@/features/pairing/connect-card';
import { usePairing } from '@/features/pairing/use-pairing';
import { useSession } from '@/features/session/session-provider';
import { formatShortDay } from '@/lib/format-date';

const GROUP_GAP_MS = 5 * 60 * 1000;

export function ChatScreen() {
  const { userId } = useSession();
  const pairing = usePairing();

  if (userId && pairing.data?.status === 'paired') {
    const { coupleId, partnerName } = pairing.data;
    return <Chat key={coupleId} coupleId={coupleId} partnerName={partnerName} userId={userId} />;
  }

  return (
    <Screen ambient>
      <Intro title="Chat">A private chat for the two of you.</Intro>
      <ConnectCard />
    </Screen>
  );
}

type ChatProps = { coupleId: string; partnerName: string; userId: string };

function Chat({ coupleId, partnerName, userId }: ChatProps) {
  const { items, isLoading, error, retry, loadOlder } = useChat(coupleId, userId);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const openActions = useCallback((item: ChatItem) => setSelectedId(item.id), []);
  // Read from the live list, so the sheet closes when the message is deleted elsewhere.
  const selected = items.find((item) => item.id === selectedId && item.text !== null);

  const newest = items[0];
  const send = useOutbox((state) => state.send);
  const { mutate: react } = useMutation({ mutationFn: reactToMessage });
  const love = useCallback(
    ({ id, reactions }: ChatItem) =>
      react({ id, reaction: reactions[userId] === HEART ? null : HEART }),
    [react, userId],
  );

  useChatNotifications();

  return (
    <KeyboardAvoidingView style={styles.fill} behavior="padding">
      <ChatHeader partnerName={partnerName} />
      <View style={styles.fill}>
        <ChatBackground />
        <View style={styles.content}>
          {items.length === 0 ? (
            <View style={styles.fill}>
              {isLoading || error ? (
                <QueryStatus query={{ error, isFetching: false, refetch: retry }} />
              ) : (
                <EmptyChat
                  partnerName={partnerName}
                  onSendHug={() => send(coupleId, { text: STICKERS.hug.text, sticker: 'hug' })}
                />
              )}
            </View>
          ) : (
            <FlatList
              inverted
              data={items}
              keyExtractor={(item) => item.id}
              renderItem={({ item, index }) => (
                <View style={styles.item}>
                  {startsNewDay(item, items[index + 1]) ? (
                    <AppText variant="caption" color="textMuted" style={styles.centered}>
                      {formatShortDay(item.createdAt)}
                    </AppText>
                  ) : null}
                  <MessageBubble
                    item={item}
                    isMine={item.authorId === userId}
                    authorName={partnerName}
                    isLastInGroup={isLastInGroup(item, items[index - 1])}
                    onOpenActions={openActions}
                    onLove={love}
                  />
                </View>
              )}
              keyboardShouldPersistTaps="handled"
              onEndReachedThreshold={0.5}
              onEndReached={loadOlder}
              showsVerticalScrollIndicator={false}
            />
          )}
          {(newest?.feeling || newest?.isNote) && newest.authorId !== userId ? (
            <GentleReplies onReply={(content) => send(coupleId, content)} />
          ) : null}
          <Composer coupleId={coupleId} partnerName={partnerName} />
        </View>
        {newest && isLoving(newest) ? (
          <FloatingHearts key={newest.id} sentAt={newest.createdAt} />
        ) : null}
      </View>
      {selected ? (
        <MessageActions item={selected} userId={userId} onClose={() => setSelectedId(null)} />
      ) : null}
    </KeyboardAvoidingView>
  );
}

/** The list is newest first, so the next item is the older one. */
function startsNewDay(item: ChatItem, older: ChatItem | undefined): boolean {
  const toDay = ({ createdAt }: ChatItem) => new Date(createdAt).toDateString();
  return !older || toDay(item) !== toDay(older);
}

/** A group ends when the other person answers or after a few quiet minutes. */
function isLastInGroup(item: ChatItem, newer: ChatItem | undefined): boolean {
  if (!newer || newer.authorId !== item.authorId) return true;
  const gap = new Date(newer.createdAt).getTime() - new Date(item.createdAt).getTime();
  return gap > GROUP_GAP_MS;
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
  content: {
    flex: 1,
    width: '100%',
    maxWidth: ContentWidth.wide,
    alignSelf: 'center',
    paddingHorizontal: Spacing.md,
    paddingBottom: Spacing.sm,
  },
  centered: { textAlign: 'center' },
  item: { gap: Spacing.sm, paddingVertical: 3 },
});
