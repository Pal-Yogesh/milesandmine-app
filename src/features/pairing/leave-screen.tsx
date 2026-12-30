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
      <Intro title="Disconnect from your partner?">
        This happens right away for both of you and cannot be undone. Neither of you will be able to
        open your messages, shared answers or dates, but we keep them stored. You do not need your
        partner’s agreement, and everything under Private stays as it is.
      </Intro>
      <ErrorText error={leave.error} />
      <Button
        label="Disconnect"
        onPress={() => leave.mutate(undefined, { onSuccess: () => router.dismissTo('/') })}
        loading={leave.isPending}
      />
      <Button
        label="Stay connected"
        variant="outline"
        onPress={() => router.back()}
        disabled={leave.isPending}
      />
    </Screen>
  );
}
