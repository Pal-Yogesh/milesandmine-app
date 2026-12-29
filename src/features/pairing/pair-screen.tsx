import { useRouter } from 'expo-router';
import { Share, StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { Button } from '@/components/ui/button';
import { ErrorText } from '@/components/ui/error-text';
import { Intro } from '@/components/ui/intro';
import { Screen } from '@/components/ui/screen';
import { Skeleton } from '@/components/ui/skeleton';
import { Colors, Radius, Spacing } from '@/constants/theme';
import { formatInviteCode } from '@/features/pairing/invite-code';
import { cancelInvite, confirmInvite, createInvite } from '@/features/pairing/pairing-api';
import { usePairing, usePairingAction } from '@/features/pairing/use-pairing';

/** Follows the invite from start to finish. The server's state decides which step is shown. */
export function PairScreen() {
  const pairing = usePairing();

  return (
    <Screen hasHeader>
      {pairing.data ? (
        <PairingStep state={pairing.data} />
      ) : pairing.isError ? (
        <>
          <ErrorText error={pairing.error} />
          <Button label="Try again" onPress={() => pairing.refetch()} loading={pairing.isFetching} />
        </>
      ) : (
        <PairSkeleton />
      )}
    </Screen>
  );
}

type State = NonNullable<ReturnType<typeof usePairing>['data']>;

function PairingStep({ state }: { state: State }) {
  switch (state.status) {
    case 'none':
      return <StartStep />;
    case 'inviting':
      return <InvitingStep code={state.code} expiresAt={state.expiresAt} />;
    case 'confirming':
      return <ConfirmingStep code={state.code} partnerName={state.partnerName} />;
    case 'waiting':
      return <WaitingStep partnerName={state.partnerName} />;
    case 'paired':
      return <PairedStep partnerName={state.partnerName} />;
  }
}

function StartStep() {
  const router = useRouter();
  const create = usePairingAction(createInvite);

  return (
    <>
      <Intro title="Bring your partner in">
        One of you creates a code and the other enters it. You both confirm before anything is
        shared.
      </Intro>
      <ErrorText error={create.error} />
      <Button label="Create a code" onPress={() => create.mutate()} loading={create.isPending} />
      <Button
        label="Enter my partner’s code"
        variant="outline"
        onPress={() => router.push('/join')}
        disabled={create.isPending}
      />
    </>
  );
}

function InvitingStep({ code, expiresAt }: { code: string; expiresAt: string }) {
  const cancel = usePairingAction(cancelInvite);
  const formattedCode = formatInviteCode(code);
  const expiry = new Date(expiresAt).toLocaleString(undefined, {
    weekday: 'long',
    hour: 'numeric',
    minute: '2-digit',
  });

  function share() {
    // Closing the share sheet is not a failure, and the code stays on screen either way.
    Share.share({
      message: `Join me on Miles & Mine. My code is ${formattedCode}. It works once, for 24 hours.`,
    }).catch(() => undefined);
  }

  return (
    <>
      <Intro title="Send this to your partner">
        They enter it in their own app. Then you confirm that it is really them.
      </Intro>
      <View style={styles.codeCard}>
        <AppText
          variant="code"
          color="accent"
          selectable
          adjustsFontSizeToFit
          numberOfLines={1}
          accessibilityLabel={`Your code is ${code.split('').join(' ')}`}>
          {formattedCode}
        </AppText>
        <AppText variant="caption" color="textMuted">
          Works once, until {expiry}
        </AppText>
      </View>
      <ErrorText error={cancel.error} />
      <Button label="Share code" onPress={share} disabled={cancel.isPending} />
      <Button
        label="Cancel this code"
        variant="text"
        onPress={() => cancel.mutate()}
        loading={cancel.isPending}
      />
    </>
  );
}

function ConfirmingStep({ code, partnerName }: { code: string; partnerName: string }) {
  const confirm = usePairingAction(confirmInvite);
  const decline = usePairingAction(cancelInvite);

  return (
    <>
      <Intro title={`${partnerName} wants to join you`}>
        Confirm only if this is your partner. If you do not recognise the name, decline and the code
        stops working.
      </Intro>
      <ErrorText error={confirm.error ?? decline.error} />
      <Button
        label="Yes, this is my partner"
        onPress={() => confirm.mutate(code)}
        loading={confirm.isPending}
        disabled={decline.isPending}
      />
      <Button
        label="Decline"
        variant="outline"
        onPress={() => decline.mutate()}
        loading={decline.isPending}
        disabled={confirm.isPending}
      />
    </>
  );
}

function WaitingStep({ partnerName }: { partnerName: string }) {
  const withdraw = usePairingAction(cancelInvite);

  return (
    <>
      <Intro title={`Waiting for ${partnerName}`}>
        Ask {partnerName} to open Miles & Mine and confirm. This page updates by itself.
      </Intro>
      <ErrorText error={withdraw.error} />
      <Button
        label="Withdraw my request"
        variant="outline"
        onPress={() => withdraw.mutate()}
        loading={withdraw.isPending}
      />
    </>
  );
}

function PairedStep({ partnerName }: { partnerName: string }) {
  const router = useRouter();

  return (
    <>
      <Intro title={`You and ${partnerName} are paired`}>
        Your shared space is open to the two of you and nobody else.
      </Intro>
      <Button label="Go to our space" onPress={() => router.dismissTo('/')} />
    </>
  );
}

function PairSkeleton() {
  return (
    <View accessible accessibilityLabel="Loading" style={styles.skeleton}>
      <Skeleton width="70%" height={36} />
      <Skeleton height={48} />
      <Skeleton height={54} radius={Radius.md} />
      <Skeleton height={54} radius={Radius.md} />
    </View>
  );
}

const styles = StyleSheet.create({
  codeCard: {
    alignItems: 'center',
    gap: Spacing.sm,
    paddingVertical: Spacing.xl,
    paddingHorizontal: Spacing.md,
    borderRadius: Radius.md,
    backgroundColor: Colors.surface,
  },
  skeleton: { gap: Spacing.md },
});
