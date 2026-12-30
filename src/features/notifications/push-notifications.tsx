import { useRouter } from 'expo-router';
import { useEffect } from 'react';

import { registerDevice } from '@/features/notifications/notifications-api';
import {
  areNotificationsAllowed,
  clearTappedNotification,
  getPushToken,
  onPushTokenChange,
  useTappedNotificationUrl,
} from '@/lib/notifications';

/** The only screens a notification may open. */
const SCREENS = ['/chat', '/'] as const;

async function refreshDevice() {
  if (!(await areNotificationsAllowed())) return;
  const token = await getPushToken();
  if (token) await registerDevice(token);
}

/** Runs while someone is signed in: keeps their phone registered and opens tapped notifications. */
export function PushNotifications() {
  const router = useRouter();
  const tappedUrl = useTappedNotificationUrl();

  useEffect(() => {
    refreshDevice().catch(() => undefined);
    return onPushTokenChange((token) => {
      registerDevice(token).catch(() => undefined);
    });
  }, []);

  useEffect(() => {
    const screen = SCREENS.find((url) => url === tappedUrl);
    if (!screen) return;
    clearTappedNotification();
    router.navigate(screen);
  }, [tappedUrl, router]);

  return null;
}
