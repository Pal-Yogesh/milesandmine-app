import * as Notifications from 'expo-notifications';
import { AndroidImportance, AndroidNotificationVisibility } from 'expo-notifications';
import { Platform } from 'react-native';

/** The only file that talks to the notification SDK. */

/** The backend sends to this channel, so both names must match. */
const CHANNEL_ID = 'messages';

async function createChannel() {
  await Notifications.setNotificationChannelAsync(CHANNEL_ID, {
    name: 'Messages from your partner',
    importance: AndroidImportance.HIGH,
    lockscreenVisibility: AndroidNotificationVisibility.PRIVATE,
  });
}

export async function areNotificationsAllowed(): Promise<boolean> {
  return (await Notifications.getPermissionsAsync()).granted;
}

/** Android shows the question only once a channel exists. */
export async function askForNotifications(): Promise<boolean> {
  await createChannel();
  return (await Notifications.requestPermissionsAsync()).granted;
}

/** Null on iPhone for now: Apple's token needs its own setup on the server. */
export async function getPushToken(): Promise<string | null> {
  if (Platform.OS !== 'android') return null;
  await createChannel();
  const { data } = await Notifications.getDevicePushTokenAsync();
  return data;
}

export function onPushTokenChange(callback: (token: string) => void): () => void {
  if (Platform.OS !== 'android') return () => undefined;
  const subscription = Notifications.addPushTokenListener(({ data }) => callback(data));
  return () => subscription.remove();
}

/** While the app is open, a message for the screen being read needs no banner. */
export function setNotificationFilter(shouldShow: (url: unknown) => boolean) {
  Notifications.setNotificationHandler({
    handleNotification: async ({ request }) => {
      const isShown = shouldShow(request.content.data?.url);
      return {
        shouldShowBanner: isShown,
        shouldShowList: isShown,
        shouldPlaySound: isShown,
        shouldSetBadge: false,
      };
    },
  });
}

/** The screen named by the notification the person just tapped, if any. */
export function useTappedNotificationUrl(): string | null {
  const response = Notifications.useLastNotificationResponse();
  const url = response?.notification.request.content.data?.url;
  return typeof url === 'string' ? url : null;
}

export const clearTappedNotification = () => Notifications.clearLastNotificationResponse();

export const clearShownNotifications = () => Notifications.dismissAllNotificationsAsync();
