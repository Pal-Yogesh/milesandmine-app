import { Inter_400Regular } from '@expo-google-fonts/inter/400Regular';
import { Inter_600SemiBold } from '@expo-google-fonts/inter/600SemiBold';
import { LibreBaskerville_400Regular } from '@expo-google-fonts/libre-baskerville/400Regular';
import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';

import { Colors } from '@/constants/theme';
import { useSession } from '@/features/session/session-provider';
import { SessionErrorScreen, SessionLoadingScreen } from '@/features/session/session-screens';
import { AppProviders } from '@/providers/app-providers';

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
      <StatusBar style="light" />
      <RootNavigator />
    </AppProviders>
  );
}

const formHeader = { headerShown: true, title: '' } as const;

/** The session decides which screens exist, so no screen has to redirect after sign-in or sign-out. */
function RootNavigator() {
  const { status, retry } = useSession();

  if (status === 'loading') return <SessionLoadingScreen />;
  if (status === 'error') return <SessionErrorScreen onRetry={retry} />;

  return (
    <Stack
      screenOptions={{
        headerShown: false,
        headerShadowVisible: false,
        headerBackButtonDisplayMode: 'minimal',
        headerStyle: { backgroundColor: Colors.background },
        headerTintColor: Colors.text,
        contentStyle: { backgroundColor: Colors.background },
      }}>
      <Stack.Protected guard={status === 'signedOut'}>
        <Stack.Screen name="welcome" />
        <Stack.Screen name="age-check" options={formHeader} />
        <Stack.Screen name="sign-up" options={formHeader} />
        <Stack.Screen name="sign-in" options={formHeader} />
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
        <Stack.Screen name="question" options={formHeader} />
        <Stack.Screen name="dates" options={formHeader} />
        <Stack.Screen name="add-date" options={formHeader} />
        <Stack.Screen name="check-in" options={formHeader} />
        <Stack.Screen name="check-ins" options={formHeader} />
        <Stack.Screen name="writing/[kind]/index" options={formHeader} />
        <Stack.Screen name="writing/[kind]/[id]" options={formHeader} />
        <Stack.Screen name="breathe" options={formHeader} />
        <Stack.Screen name="help" options={formHeader} />
        <Stack.Screen name="change-name" options={formHeader} />
        <Stack.Screen name="change-focus" options={formHeader} />
      </Stack.Protected>
    </Stack>
  );
}
