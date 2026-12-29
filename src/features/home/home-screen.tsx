import { useMutation } from '@tanstack/react-query';
import { StyleSheet, View } from 'react-native';

import { Logo } from '@/components/logo';
import { AppText } from '@/components/ui/app-text';
import { Button } from '@/components/ui/button';
import { Screen } from '@/components/ui/screen';
import { Spacing } from '@/constants/theme';
import { signOut } from '@/lib/auth';

/** Temporary landing page until My Space and pairing are built. */
export function HomeScreen() {
  const leave = useMutation({ mutationFn: signOut });

  return (
    <Screen>
      <View style={styles.message}>
        <Logo />
        <AppText variant="display" accessibilityRole="header" style={styles.centered}>
          Your account is ready
        </AppText>
        <AppText color="textMuted" style={styles.centered}>
          Your space will appear here next.
        </AppText>
      </View>
      <Button label="Sign out" variant="outline" onPress={() => leave.mutate()} loading={leave.isPending} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  message: { flex: 1, justifyContent: 'center', gap: Spacing.md },
  centered: { textAlign: 'center' },
});
