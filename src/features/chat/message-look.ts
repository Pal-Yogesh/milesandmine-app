import type { Message } from '@/features/chat/chat-api';

export const HEART = '❤️';

const LOVING_STICKERS: Message['sticker'][] = ['hug', 'kiss', 'love'];

/** Emoji, their joiners and spaces. Written as ranges, which every JavaScript engine supports. */
const ONLY_EMOJI = /^[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{2B50}\u{FE0F}\u{200D}\s]{1,8}$/u;

/** A few emoji on their own are shown large, without a bubble. */
export const isOnlyEmoji = (text: string) => ONLY_EMOJI.test(text);

/** These make hearts float over the chat. */
export const isLoving = ({ text, sticker, flower }: Pick<Message, 'text' | 'sticker' | 'flower'>) =>
  text === HEART || Boolean(flower) || LOVING_STICKERS.includes(sticker);
