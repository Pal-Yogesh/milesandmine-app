import { useMutation } from '@tanstack/react-query';
import Constants from 'expo-constants';
import { useRouter } from 'expo-router';
import { StyleSheet } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { Button } from '@/components/ui/button';
import { ErrorText } from '@/components/ui/error-text';
import { ListSection } from '@/components/ui/list-section';
import { NavRow } from '@/components/ui/nav-row';
import { Screen } from '@/components/ui/screen';
import { FOCUS_OPTIONS } from '@/features/focus/focus-options';
import { usePairing } from '@/features/pairing/use-pairing';
import { leaveSession } from '@/features/session/leave-session';
import { useSession } from '@/features/session/session-provider';
import { ProfileCard } from '@/features/settings/profile-card';
import { ThemePicker } from '@/features/settings/theme-picker';

export function SettingsScreen() {
  const router = useRouter();
  const { profile } = useSession();
  const pairing = usePairing();
  const leave = useMutation({ mutationFn: leaveSession });
  const focus = FOCUS_OPTIONS.find((option) => option.value === profile?.focus);
  const isCouple = focus?.value === 'couple';
  const paired = pairing.data?.status === 'paired' ? pairing.data : null;

  return (
    <Screen ambient>
      <AppText variant="display" accessibilityRole="header">
        Settings
      </AppText>
      <ProfileCard name={profile?.displayName ?? ''} partnerName={paired?.partnerName ?? null} />
      {isCouple && paired ? <ThemePicker space={paired.space} /> : null}

      <ListSection title="Your app">
        {paired ? (
          <NavRow
            icon="bell"
            tint="gold"
            label="Notifications"
            value="Messages and quiet hours"
            onPress={() => router.push('/notifications')}
          />
        ) : (
          <NavRow
            icon="us"
            tint="rose"
            label="Connect with a partner"
            value={isCouple ? 'Create or enter a code' : 'First choose “I’m in a relationship”'}
            onPress={() => router.push(isCouple ? '/pair' : '/change-focus')}
          />
        )}
        <NavRow
          icon="path"
          tint="sky"
          label="What brings you here"
          value={focus?.title}
          onPress={() => router.push('/change-focus')}
        />
      </ListSection>

      <ListSection title="Help and safety">
        <NavRow
          icon="help"
          tint="sage"
          label="Urgent help"
          value="Numbers to call right now"
          onPress={() => router.push('/help')}
        />
        {paired ? (
          <NavRow
            icon="leave"
            tint="lilac"
            label="Disconnect"
            value={`End the connection with ${paired.partnerName}`}
            onPress={() => router.push('/leave')}
          />
        ) : null}
      </ListSection>

      <ErrorText error={leave.error} />
      <Button
        label="Sign out"
        variant="outline"
        onPress={() => leave.mutate()}
        loading={leave.isPending}
      />
      <AppText variant="caption" color="textMuted" style={styles.version}>
        Miles & Mine {Constants.expoConfig?.version}
      </AppText>
    </Screen>
  );
}

const styles = StyleSheet.create({ version: { textAlign: 'center' } });
