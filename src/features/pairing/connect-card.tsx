import { useRouter } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { ErrorText } from '@/components/ui/error-text';
import { Picture } from '@/components/ui/picture';
import { QueryStatus } from '@/components/ui/query-status';
import { Radius, Spacing } from '@/constants/theme';
import { createInvite, type PairingState } from '@/features/pairing/pairing-api';
import { usePairing, usePairingAction } from '@/features/pairing/use-pairing';
import { useColors } from '@/providers/theme-context';

const STEPS = [
  'One of you creates a code',
  'The other enters it in their app',
  'You confirm it is really them',
] as const;

/** What people see in every shared section until they are connected: always the next step. */
export function ConnectCard() {
  const router = useRouter();
  const pairing = usePairing();

  if (!pairing.data) return <QueryStatus query={pairing} rows={1} />;
  if (pairing.data.status === 'none') return <StartCard />;
  if (pairing.data.status === 'paired') return null;

  const { title, text, action } = getProgress(pairing.data);
  return (
    <Card style={styles.card}>
      <AppText variant="title">{title}</AppText>
      <AppText color="textMuted">{text}</AppText>
      <Button label={action} onPress={() => router.push('/pair')} />
    </Card>
  );
}

function StartCard() {
  const router = useRouter();
  const colors = useColors();
  const create = usePairingAction(createInvite);

  return (
    <Card style={styles.card}>
      <View style={styles.picture}>
        <Picture name="hug" size={112} />
      </View>
      <AppText variant="title">Connect with your partner</AppText>
      <View style={styles.steps}>
        {STEPS.map((step, index) => (
          <View key={step} style={styles.step}>
            <View style={[styles.number, { backgroundColor: colors.hero }]}>
              <AppText variant="caption" color="onHero">
                {index + 1}
              </AppText>
            </View>
            <AppText style={styles.stepText}>{step}</AppText>
          </View>
        ))}
      </View>
      <ErrorText error={create.error} />
      <Button
        label="Create a code"
        loading={create.isPending}
        onPress={() => create.mutate(undefined, { onSuccess: () => router.push('/pair') })}
      />
      <Button
        label="I have a code"
        variant="outline"
        disabled={create.isPending}
        onPress={() => router.push('/join')}
      />
    </Card>
  );
}

type InProgress = Exclude<PairingState, { status: 'none' | 'paired' }>;

function getProgress(state: InProgress): { title: string; text: string; action: string } {
  switch (state.status) {
    case 'inviting':
      return {
        title: 'Your code is ready',
        text: 'Send it to your partner. We will show it here when they use it.',
        action: 'See my code',
      };
    case 'confirming':
      return {
        title: `${state.partnerName} used your code`,
        text: 'One last step: confirm that this is your partner.',
        action: 'Check now',
      };
    case 'waiting':
      return {
        title: `Waiting for ${state.partnerName}`,
        text: 'Ask them to open the app and confirm.',
        action: 'See my request',
      };
  }
}

const styles = StyleSheet.create({
  card: { gap: Spacing.md, padding: Spacing.lg, borderRadius: Radius.lg },
  picture: { alignItems: 'center' },
  steps: { gap: Spacing.sm + 4 },
  step: { flexDirection: 'row', alignItems: 'center', gap: Spacing.md },
  stepText: { flex: 1 },
  number: {
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
