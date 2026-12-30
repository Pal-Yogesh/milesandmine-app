import { memo, useRef } from 'react';
import { Image, StyleSheet, View } from 'react-native';
import Animated, { ZoomIn } from 'react-native-reanimated';

import { AppText } from '@/components/ui/app-text';
import { Avatar } from '@/components/ui/avatar';
import { PressableScale } from '@/components/ui/pressable-scale';
import { Motion, Radius, Spacing } from '@/constants/theme';
import { FeelingBubble } from '@/features/chat/feeling-bubble';
import { isOnlyEmoji } from '@/features/chat/message-look';
import { NoteBubble } from '@/features/chat/note-bubble';
import { STICKERS } from '@/features/chat/stickers';
import { ThanksBubble } from '@/features/chat/thanks-card';
import type { ChatItem } from '@/features/chat/use-chat';
import { formatTime } from '@/lib/format-date';
import { useColors } from '@/providers/theme-context';

const DOUBLE_TAP_MS = 300;
const AVATAR_SIZE = 28;

type MessageBubbleProps = {
  item: ChatItem;
  isMine: boolean;
  authorName: string;
  /** The last of several messages in a row carries the picture and the time. */
  isLastInGroup: boolean;
  onOpenActions: (item: ChatItem) => void;
  onLove: (item: ChatItem) => void;
};

export const MessageBubble = memo(function MessageBubble({
  item,
  isMine,
  authorName,
  isLastInGroup,
  onOpenActions,
  onLove,
}: MessageBubbleProps) {
  const lastTap = useRef(0);
  const isDeleted = item.text === null;
  const text = item.text ?? 'Message deleted';
  const status = getStatus(item);
  const reactions = Object.values(item.reactions);
  const showStatus = isLastInGroup || item.delivery !== 'sent' || item.editedAt !== null;

  function handlePress() {
    if (item.delivery === 'failed') return onOpenActions(item);
    const now = Date.now();
    const isDoubleTap = now - lastTap.current < DOUBLE_TAP_MS;
    lastTap.current = isDoubleTap ? 0 : now;
    if (isDoubleTap && item.delivery === 'sent') onLove(item);
  }

  return (
    <View style={[styles.row, isMine ? styles.mine : styles.theirs]}>
      {isMine ? null : (
        <View style={styles.avatar}>
          {isLastInGroup ? <Avatar name={authorName} size={AVATAR_SIZE} isPartner /> : null}
        </View>
      )}
      <View style={[styles.column, isMine ? styles.alignEnd : styles.alignStart]}>
        <PressableScale
          accessibilityRole={isDeleted ? 'text' : 'button'}
          accessibilityLabel={[isMine ? 'You' : authorName, text, status, ...reactions].join('. ')}
          accessibilityHint={
            isDeleted ? undefined : 'Tap twice to love it, or hold for more actions'
          }
          disabled={isDeleted}
          delayLongPress={250}
          onLongPress={() => onOpenActions(item)}
          onPress={handlePress}>
          <Content
            item={item}
            isMine={isMine}
            authorName={authorName}
            isLastInGroup={isLastInGroup}
          />
        </PressableScale>
        {reactions.length > 0 ? <Reactions reactions={reactions} /> : null}
        {showStatus ? (
          <AppText variant="caption" color={item.delivery === 'failed' ? 'danger' : 'textMuted'}>
            {status}
          </AppText>
        ) : null}
      </View>
    </View>
  );
});

type ContentProps = Pick<MessageBubbleProps, 'item' | 'isMine' | 'authorName' | 'isLastInGroup'>;

function Content({ item, isMine, authorName, isLastInGroup }: ContentProps) {
  const colors = useColors();
  const { text, sticker, feeling, isNote, flower } = item;

  if (feeling) {
    return <FeelingBubble shared={feeling} title={isMine ? 'You feel' : `${authorName} feels`} />;
  }

  if (sticker && STICKERS[sticker]) {
    return <Image accessible={false} source={STICKERS[sticker].image} style={styles.sticker} />;
  }
  if (text && flower) {
    const title = isMine ? 'Your thank-you' : `A thank-you from ${authorName}`;
    return <ThanksBubble text={text} title={title} flower={flower} />;
  }
  if (text && isNote) {
    return <NoteBubble text={text} title={isMine ? 'Your note' : `A note from ${authorName}`} />;
  }
  if (text && isOnlyEmoji(text)) return <AppText style={styles.emoji}>{text}</AppText>;

  return (
    <View
      style={[
        styles.bubble,
        isLastInGroup && (isMine ? styles.mineCorner : styles.theirsCorner),
        { backgroundColor: isMine ? colors.hero : colors.surface },
      ]}>
      <AppText color={isMine ? 'onHero' : 'text'} style={text === null && styles.deleted}>
        {text ?? 'Message deleted'}
      </AppText>
    </View>
  );
}

function Reactions({ reactions }: { reactions: string[] }) {
  const colors = useColors();

  return (
    <Animated.View
      entering={ZoomIn.duration(Motion.enter)}
      style={[
        styles.reactions,
        { backgroundColor: colors.surface, borderColor: colors.background },
      ]}>
      <AppText variant="caption">{reactions.join(' ')}</AppText>
    </Animated.View>
  );
}

function getStatus({ delivery, createdAt, editedAt, text }: ChatItem): string {
  if (delivery === 'sending') return 'Sending';
  if (delivery === 'failed') return 'Not sent. Tap to try again';
  return editedAt && text !== null ? `${formatTime(createdAt)}, edited` : formatTime(createdAt);
}

const styles = StyleSheet.create({
  row: { maxWidth: '86%', flexDirection: 'row', gap: Spacing.sm },
  mine: { alignSelf: 'flex-end' },
  theirs: { alignSelf: 'flex-start' },
  avatar: { width: AVATAR_SIZE, justifyContent: 'flex-end', paddingBottom: Spacing.lg - 2 },
  column: { flexShrink: 1, gap: 2 },
  alignEnd: { alignItems: 'flex-end' },
  alignStart: { alignItems: 'flex-start' },
  bubble: {
    paddingVertical: Spacing.sm + 2,
    paddingHorizontal: Spacing.md,
    borderRadius: Radius.lg - 2,
  },
  mineCorner: { borderBottomRightRadius: Spacing.xs },
  theirsCorner: { borderBottomLeftRadius: Spacing.xs },
  sticker: { width: 148, height: 148 },
  emoji: { fontSize: 48, lineHeight: 62 },
  deleted: { fontStyle: 'italic', opacity: 0.75 },
  reactions: {
    marginTop: -Spacing.sm,
    paddingHorizontal: Spacing.sm,
    borderRadius: Radius.md,
    borderWidth: 2,
  },
});
