import {
  collection,
  getFirestore,
  limit,
  onSnapshot,
  orderBy,
  query,
} from '@react-native-firebase/firestore';

import type { Message } from '@/features/chat/chat-api';

/**
 * The only file that reads Firestore directly, so new messages arrive at once and the last
 * ones open without a connection. All changes still go through the API.
 */
export function subscribeToMessages(
  coupleId: string,
  count: number,
  onChange: (newestFirst: Message[]) => void,
  onError: (error: Error) => void,
): () => void {
  const messages = collection(getFirestore(), 'couples', coupleId, 'messages');

  return onSnapshot(
    query(messages, orderBy('createdAt', 'desc'), limit(count)),
    (snapshot) =>
      onChange(snapshot.docs.map((doc) => ({ ...(doc.data() as Omit<Message, 'id'>), id: doc.id }))),
    onError,
  );
}
