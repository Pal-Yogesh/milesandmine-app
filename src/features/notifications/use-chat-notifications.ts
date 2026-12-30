import { useFocusEffect } from 'expo-router';
import { useCallback } from 'react';

import { registerDevice } from '@/features/notifications/notifications-api';
import {
  askForNotifications,
  clearShownNotifications,
  getPushToken,
  setNotificationFilter,
} from '@/lib/notifications';

async function enable() {
  if (!(await askForNotifications())) return;
  const token = await getPushToken();
  if (token) await registerDevice(token);
}

/**
 * Asks for permission in the chat, where the reason is clear, and keeps the phone
 * quiet while the chat is open.
 */
export function useChatNotifications() {
  useFocusEffect(
    useCallback(() => {
      // Chat works without notifications, so a failure here stays silent.
      enable().catch(() => undefined);
      clearShownNotifications().catch(() => undefined);
      setNotificationFilter((url) => url !== '/chat');
      return () => setNotificationFilter(() => true);
    }, []),
  );
}
