import { randomUUID } from 'expo-crypto';
import { create } from 'zustand';

import { sendMessage, type MessageContent } from '@/features/chat/chat-api';

export type OutgoingMessage = MessageContent & {
  id: string;
  coupleId: string;
  createdAt: string;
  status: 'sending' | 'failed';
};

type OutboxState = {
  /** Oldest first. */
  messages: OutgoingMessage[];
  /** Unsent text in the composer. Kept when the chat screen closes. */
  draft: string;
  setDraft: (draft: string) => void;
  send: (coupleId: string, content: MessageContent) => void;
  retry: (id: string) => void;
  /** For messages that have arrived, or that the person gave up on. */
  remove: (ids: string[]) => void;
  clear: () => void;
};

/** Messages on their way to the backend. They show at once and can be sent again after a failure. */
export const useOutbox = create<OutboxState>((set, get) => {
  function setStatus(id: string, status: OutgoingMessage['status']) {
    set(({ messages }) => ({
      messages: messages.map((message) => (message.id === id ? { ...message, status } : message)),
    }));
  }

  async function deliver({ id, text, sticker, feeling, isNote, flower }: OutgoingMessage) {
    try {
      // The message leaves the outbox once it shows up in the live chat, so it never flickers.
      await sendMessage({ id, text, sticker, feeling, isNote, flower });
    } catch {
      setStatus(id, 'failed');
    }
  }

  return {
    messages: [],
    draft: '',
    setDraft: (draft) => set({ draft }),
    send: (coupleId, content) => {
      const message: OutgoingMessage = {
        ...content,
        id: randomUUID(),
        coupleId,
        createdAt: new Date().toISOString(),
        status: 'sending',
      };
      set(({ messages }) => ({ messages: [...messages, message] }));
      void deliver(message);
    },
    retry: (id) => {
      const message = get().messages.find((item) => item.id === id);
      if (message?.status !== 'failed') return;
      setStatus(id, 'sending');
      void deliver(message);
    },
    remove: (ids) =>
      set(({ messages }) => ({ messages: messages.filter(({ id }) => !ids.includes(id)) })),
    clear: () => set({ messages: [], draft: '' }),
  };
});
