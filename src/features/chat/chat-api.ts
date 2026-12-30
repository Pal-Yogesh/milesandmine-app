import type { Feeling, Need } from '@/features/check-in/check-in-api';
import { apiRequest } from '@/lib/api-client';

/** The backend accepts only these. */
export const REACTIONS = ['❤️', '😂', '🥹', '👍', '🫂'] as const;

export type Reaction = (typeof REACTIONS)[number];

export type Sticker = 'hug' | 'kiss' | 'love' | 'miss-you' | 'good-morning' | 'good-night';

export type Flower = 'rose' | 'sunflower' | 'tulip' | 'daisy';

/** A copy of a check-in, with only the parts its author chose to share. */
export type SharedFeeling = {
  feeling: Feeling;
  intensity: number;
  need: Need | null;
  note: string | null;
};

/** What a person sends. `text` always says it in words, also for a sticker or a feeling. */
export type MessageContent = {
  text: string;
  sticker?: Sticker | null;
  feeling?: SharedFeeling | null;
  /** Written with "Understand me" and shown as a card. */
  isNote?: boolean;
  /** Makes it a thank-you card. */
  flower?: Flower | null;
};

export type Message = {
  id: string;
  authorId: string;
  /** Null once the author has deleted it. */
  text: string | null;
  /** Shown instead of the text. Missing on messages from before stickers existed. */
  sticker?: Sticker | null;
  /** Shown as a card instead of the text. */
  feeling?: SharedFeeling | null;
  /** Written with "Understand me" and shown as a card. */
  isNote?: boolean;
  /** Makes it a thank-you card. */
  flower?: Flower | null;
  createdAt: string;
  editedAt: string | null;
  /** One reaction per person, by user id. */
  reactions: Record<string, Reaction>;
};

export const MAX_MESSAGE_LENGTH = 2000;

/** Safe to repeat with the same id: the backend saves it once. */
export const sendMessage = (input: MessageContent & { id: string }) =>
  apiRequest<Message>('/couple/messages', { method: 'POST', body: input });

export const editMessage = ({ id, text }: { id: string; text: string }) =>
  apiRequest<null>(`/couple/messages/${id}`, { method: 'PATCH', body: { text } });

export const deleteMessage = (id: string) =>
  apiRequest<null>(`/couple/messages/${id}`, { method: 'DELETE' });

export const reactToMessage = ({ id, reaction }: { id: string; reaction: Reaction | null }) =>
  apiRequest<null>(`/couple/messages/${id}/reaction`, { method: 'PUT', body: { reaction } });
