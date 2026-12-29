import { useRouter } from 'expo-router';

import { Button } from '@/components/ui/button';
import { ErrorText } from '@/components/ui/error-text';
import { Intro } from '@/components/ui/intro';
import { Screen } from '@/components/ui/screen';
import { leavePair } from '@/features/pairing/pairing-api';
import { usePairingAction } from '@/features/pairing/use-pairing';

export function LeaveScreen() {
  const router = useRouter();
  const leave = usePairingAction(leavePair);

  return (
    <Screen hasHeader>
      <Intro title="Leave your shared space?">
        It closes for both of you right away and cannot be reopened. Your shared answers and dates will
        no longer be available to either of you. You do not need your partner’s agreement, and your
        private space stays as it is.
      </Intro>
      <ErrorText error={leave.error} />
      <Button
        label="Leave shared space"
        onPress={() => leave.mutate(undefined, { onSuccess: () => router.dismissTo('/') })}
        loading={leave.isPending}
      />
      <Button
        label="Stay"
        variant="outline"
        onPress={() => router.back()}
        disabled={leave.isPending}
      />
    </Screen>
  );
}
