import { useEffect, useMemo, useState } from 'react';

import type { Message } from '@/features/chat/chat-api';
import { useOutbox, type OutgoingMessage } from '@/features/chat/outbox-store';
import { subscribeToMessages } from '@/lib/live-messages';

const PAGE_SIZE = 30;

export type ChatItem = Message & { delivery: 'sent' | OutgoingMessage['status'] };

/** The live chat, newest first, with messages that are still being sent on top. */
export function useChat(coupleId: string, userId: string) {
  const [count, setCount] = useState(PAGE_SIZE);
  const [attempt, setAttempt] = useState(0);
  const [saved, setSaved] = useState<Message[] | null>(null);
  const [error, setError] = useState<Error | null>(null);
  const outbox = useOutbox((state) => state.messages);
  const removeFromOutbox = useOutbox((state) => state.remove);

  useEffect(
    () =>
      subscribeToMessages(
        coupleId,
        count,
        (messages) => {
          setSaved(messages);
          setError(null);
          removeFromOutbox(messages.map(({ id }) => id));
        },
        setError,
      ),
    // `attempt` starts a new subscription after an error.
    [coupleId, count, attempt, removeFromOutbox],
  );

  const items = useMemo<ChatItem[]>(() => {
    const outgoing = outbox
      .filter((message) => message.coupleId === coupleId)
      .map((message) => ({
        id: message.id,
        authorId: userId,
        text: message.text,
        sticker: message.sticker,
        feeling: message.feeling,
        isNote: message.isNote,
        flower: message.flower,
        createdAt: message.createdAt,
        editedAt: null,
        reactions: {},
        delivery: message.status,
      }));
    return [
      ...outgoing.reverse(),
      ...(saved ?? []).map((message) => ({ ...message, delivery: 'sent' as const })),
    ];
  }, [outbox, saved, coupleId, userId]);

  return {
    items,
    isLoading: saved === null && error === null,
    error,
    retry: () => {
      setError(null);
      setAttempt((current) => current + 1);
    },
    loadOlder: () => {
      if (saved && saved.length >= count) setCount(count + PAGE_SIZE);
    },
  };
}
