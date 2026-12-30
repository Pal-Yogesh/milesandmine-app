import { useMutation } from '@tanstack/react-query';
import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { Button } from '@/components/ui/button';
import { Screen } from '@/components/ui/screen';
import { Skeleton } from '@/components/ui/skeleton';
import { Radius, Spacing } from '@/constants/theme';
import { leaveSession } from '@/features/session/leave-session';

export function SessionLoadingScreen() {
  return (
    <Screen>
      <View accessible accessibilityLabel="Loading your space" style={styles.skeleton}>
        <Skeleton width="60%" height={36} />
        <Skeleton height={20} />
        <Skeleton height={140} radius={Radius.md} />
        <Skeleton height={140} radius={Radius.md} />
      </View>
    </Screen>
  );
}

export function SessionErrorScreen({ onRetry }: { onRetry: () => void }) {
  const leave = useMutation({ mutationFn: leaveSession });

  return (
    <Screen>
      <View style={styles.message}>
        <AppText variant="display" accessibilityRole="header">
          We could not reach your space
        </AppText>
        <AppText color="textMuted">Check your internet connection and try again.</AppText>
      </View>
      <Button label="Try again" onPress={onRetry} />
      <Button label="Sign out" variant="text" onPress={() => leave.mutate()} loading={leave.isPending} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  skeleton: { gap: Spacing.md },
  message: { flex: 1, justifyContent: 'center', gap: Spacing.md },
});
