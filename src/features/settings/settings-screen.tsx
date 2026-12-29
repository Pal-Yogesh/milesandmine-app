import { useMutation } from '@tanstack/react-query';
import { useRouter } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { Button } from '@/components/ui/button';
import { ErrorText } from '@/components/ui/error-text';
import { Intro } from '@/components/ui/intro';
import { NavRow } from '@/components/ui/nav-row';
import { Screen } from '@/components/ui/screen';
import { Spacing } from '@/constants/theme';
import { FOCUS_OPTIONS } from '@/features/focus/focus-options';
import { usePairing } from '@/features/pairing/use-pairing';
import { useSession } from '@/features/session/session-provider';
import { signOut } from '@/lib/auth';

export function SettingsScreen() {
  const router = useRouter();
  const { profile } = useSession();
  const pairing = usePairing();
  const leave = useMutation({ mutationFn: signOut });
  const focus = FOCUS_OPTIONS.find((option) => option.value === profile?.focus);

  return (
    <Screen>
      <Intro title="Settings" />
      <View style={styles.rows}>
        <NavRow
          label="Your name"
          value={profile?.displayName ?? ''}
          onPress={() => router.push('/change-name')}
        />
        <NavRow
          label="What brings you here"
          value={focus?.title ?? ''}
          onPress={() => router.push('/change-focus')}
        />
        {pairing.data?.status === 'paired' ? (
          <NavRow
            label="Leave shared space"
            value={`Paired with ${pairing.data.partnerName}`}
            onPress={() => router.push('/leave')}
          />
        ) : null}
      </View>
      <ErrorText error={leave.error} />
      <Button
        label="Sign out"
        variant="outline"
        onPress={() => leave.mutate()}
        loading={leave.isPending}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  rows: { gap: Spacing.sm, marginBottom: Spacing.md },
});
