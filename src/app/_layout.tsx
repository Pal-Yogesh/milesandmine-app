import { Inter_400Regular } from '@expo-google-fonts/inter/400Regular';
import { Inter_600SemiBold } from '@expo-google-fonts/inter/600SemiBold';
import { LibreBaskerville_400Regular } from '@expo-google-fonts/libre-baskerville/400Regular';
import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { Platform } from 'react-native';

import { PushNotifications } from '@/features/notifications/push-notifications';
import { useSession } from '@/features/session/session-provider';
import { SessionErrorScreen, SessionLoadingScreen } from '@/features/session/session-screens';
import { AppProviders } from '@/providers/app-providers';
import { useTheme } from '@/providers/theme-context';

SplashScreen.preventAutoHideAsync();

/** Where signed-out people land. Without it the router picks the first route it finds. */
export const unstable_settings = { anchor: 'welcome' };

export default function RootLayout() {
  const [fontsLoaded, fontError] = useFonts({
    LibreBaskerville_400Regular,
    Inter_400Regular,
    Inter_600SemiBold,
  });

  // A failed font load falls back to system fonts instead of blocking the app.
  const isReady = fontsLoaded || fontError !== null;

  useEffect(() => {
    if (isReady) SplashScreen.hide();
  }, [isReady]);

  if (!isReady) return null;

  return (
    <AppProviders>
      <RootNavigator />
    </AppProviders>
  );
}

const formHeader = { headerShown: true, title: '' } as const;
/** Only the back button, over a scene that fills the whole screen. */
const sceneHeader = {
  ...formHeader,
  headerTransparent: true,
  headerStyle: { backgroundColor: 'transparent' },
} as const;

/** The session decides which screens exist, so no screen has to redirect after sign-in or sign-out. */
function RootNavigator() {
  const { status, retry } = useSession();
  const { colors, isDark } = useTheme();

  if (status === 'loading') return <SessionLoadingScreen />;
  if (status === 'error') return <SessionErrorScreen onRetry={retry} />;

  return (
    <>
      <StatusBar style={isDark ? 'light' : 'dark'} />
      {status === 'ready' ? <PushNotifications /> : null}
      <Stack
        screenOptions={{
          // iOS keeps its own transition, because it follows the swipe-back gesture.
          animation: Platform.OS === 'android' ? 'fade_from_bottom' : 'default',
          headerShown: false,
          headerShadowVisible: false,
          headerBackButtonDisplayMode: 'minimal',
          headerStyle: { backgroundColor: colors.background },
          headerTintColor: colors.text,
          contentStyle: { backgroundColor: colors.background },
        }}>
        <Stack.Protected guard={status === 'signedOut'}>
          <Stack.Screen name="welcome" />
          <Stack.Screen name="age-check" options={sceneHeader} />
          <Stack.Screen name="sign-up" options={sceneHeader} />
          <Stack.Screen name="sign-in" options={sceneHeader} />
        </Stack.Protected>

        <Stack.Protected guard={status === 'needsProfile'}>
          <Stack.Screen name="complete-profile" />
        </Stack.Protected>

        <Stack.Protected guard={status === 'needsName'}>
          <Stack.Screen name="choose-name" />
        </Stack.Protected>

        <Stack.Protected guard={status === 'needsFocus'}>
          <Stack.Screen name="choose-focus" />
        </Stack.Protected>

        <Stack.Protected guard={status === 'ready'}>
          <Stack.Screen name="(tabs)" />
          <Stack.Screen name="pair" options={formHeader} />
          <Stack.Screen name="join" options={formHeader} />
          <Stack.Screen name="leave" options={formHeader} />
          <Stack.Screen name="notifications" options={formHeader} />
          <Stack.Screen name="space" options={formHeader} />
          <Stack.Screen name="question" options={formHeader} />
          <Stack.Screen name="dates" options={formHeader} />
          <Stack.Screen name="add-date" options={formHeader} />
          <Stack.Screen name="check-in" options={formHeader} />
          <Stack.Screen name="share-feeling" options={formHeader} />
          <Stack.Screen name="understand-me" options={formHeader} />
          <Stack.Screen name="care-note" options={formHeader} />
          <Stack.Screen name="thank-you" options={formHeader} />
          <Stack.Screen name="facts-or-guesses" options={formHeader} />
          <Stack.Screen name="check-ins" options={formHeader} />
          <Stack.Screen name="writing/[kind]/index" options={formHeader} />
          <Stack.Screen name="writing/[kind]/[id]" options={formHeader} />
          <Stack.Screen name="breathe" options={sceneHeader} />
          <Stack.Screen name="help" options={formHeader} />
          <Stack.Screen name="change-name" options={formHeader} />
          <Stack.Screen name="change-focus" options={formHeader} />
        </Stack.Protected>
      </Stack>
    </>
  );
}
