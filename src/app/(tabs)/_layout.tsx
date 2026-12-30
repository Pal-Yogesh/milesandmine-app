import { Tabs } from 'expo-router';
import type { ComponentProps } from 'react';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Icon, type IconName } from '@/components/ui/icon';
import { Fonts } from '@/constants/theme';
import { useSession } from '@/features/session/session-provider';
import { useColors } from '@/providers/theme-context';

/** The default height cuts off the bottom of the label in our font. */
const TAB_BAR_HEIGHT = 60;

/** Shared things live in Chat and Us, personal ones in Private. Only couples see the shared tabs. */
export default function TabLayout() {
  const { bottom } = useSafeAreaInsets();
  const { profile } = useSession();
  const colors = useColors();

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        animation: 'fade',
        sceneStyle: { backgroundColor: colors.background },
        tabBarStyle: {
          height: TAB_BAR_HEIGHT + bottom,
          backgroundColor: colors.background,
          borderTopColor: colors.surface,
        },
        tabBarActiveTintColor: colors.accent,
        tabBarInactiveTintColor: colors.textMuted,
        tabBarLabelStyle: { fontFamily: Fonts.bodyStrong, fontSize: 12, lineHeight: 16 },
      }}>
      <Tabs.Screen name="index" options={tab('Home', 'home')} />
      <Tabs.Protected guard={profile?.focus === 'couple'}>
        <Tabs.Screen name="chat" options={tab('Chat', 'chat')} />
        <Tabs.Screen name="us" options={tab('Us', 'us')} />
      </Tabs.Protected>
      <Tabs.Screen name="private" options={tab('Private', 'lock')} />
      <Tabs.Screen name="settings" options={tab('Settings', 'settings')} />
    </Tabs>
  );
}

function tab(title: string, icon: IconName): ComponentProps<typeof Tabs.Screen>['options'] {
  return {
    title,
    tabBarIcon: ({ focused }) => <Icon name={icon} color={focused ? 'accent' : 'textMuted'} />,
  };
}
