import { Tabs } from 'expo-router';
import { Image, type ImageSourcePropType } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Colors, Fonts } from '@/constants/theme';

const TABS = [
  { name: 'index', title: 'Home', icon: require('@/assets/images/tab-home.png') },
  { name: 'my-space', title: 'My Space', icon: require('@/assets/images/tab-my-space.png') },
  { name: 'settings', title: 'Settings', icon: require('@/assets/images/tab-settings.png') },
] satisfies { name: string; title: string; icon: ImageSourcePropType }[];

/** The default height cuts off the bottom of the label in our font. */
const TAB_BAR_HEIGHT = 60;

export default function TabLayout() {
  const { bottom } = useSafeAreaInsets();

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        sceneStyle: { backgroundColor: Colors.background },
        tabBarStyle: {
          height: TAB_BAR_HEIGHT + bottom,
          backgroundColor: Colors.background,
          borderTopColor: Colors.surface,
        },
        tabBarActiveTintColor: Colors.accent,
        tabBarInactiveTintColor: Colors.textMuted,
        tabBarLabelStyle: { fontFamily: Fonts.bodyStrong, fontSize: 12, lineHeight: 16 },
      }}>
      {TABS.map(({ name, title, icon }) => (
        <Tabs.Screen
          key={name}
          name={name}
          options={{
            title,
            tabBarIcon: ({ color, size }) => (
              <Image source={icon} style={{ width: size, height: size, tintColor: color }} />
            ),
          }}
        />
      ))}
    </Tabs>
  );
}
