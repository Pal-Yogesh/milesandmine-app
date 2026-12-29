import { useRouter } from 'expo-router';

import { AppText } from '@/components/ui/app-text';
import { Button } from '@/components/ui/button';
import { Intro } from '@/components/ui/intro';
import { NavRow } from '@/components/ui/nav-row';
import { QueryStatus } from '@/components/ui/query-status';
import { Screen } from '@/components/ui/screen';
import { SharedSpace } from '@/features/home/shared-space';
import type { PairingState } from '@/features/pairing/pairing-api';
import { usePairing } from '@/features/pairing/use-pairing';
import { useSession } from '@/features/session/session-provider';
import { getPromptOfTheDay } from '@/features/writing/prompts';

export function HomeScreen() {
  const router = useRouter();
  const { profile } = useSession();
  const focus = profile?.focus ?? 'couple';
  const prompt = getPromptOfTheDay(focus);

  return (
    <Screen>
      <Intro title={`Hello, ${profile?.displayName ?? ''}`} />
      {focus === 'couple' ? <CoupleSection /> : null}

      <AppText variant="label" color="accent">
        Just for you
      </AppText>
      <NavRow
        label="How are you feeling?"
        value="Take a moment to check in"
        onPress={() => router.push('/check-in')}
      />
      <NavRow
        label="Something to write about"
        value={prompt}
        onPress={() =>
          router.push({
            pathname: '/writing/[kind]/[id]',
            params: { kind: 'journal', id: 'new', prompt },
          })
        }
      />
      {focus === 'couple' ? null : (
        <NavRow
          label="Want to send a message?"
          value="Write it as an unsent letter first, then decide later"
          onPress={() =>
            router.push({ pathname: '/writing/[kind]/[id]', params: { kind: 'letters', id: 'new' } })
          }
        />
      )}
    </Screen>
  );
}

const INVITE_COPY: Record<
  Exclude<PairingState['status'], 'paired'>,
  { text: string; action: string }
> = {
  none: {
    text: 'Pair with your partner to open your shared space.',
    action: 'Pair with my partner',
  },
  inviting: { text: 'Your code is ready for your partner.', action: 'See my code' },
  confirming: { text: 'Someone used your code. Check that it is your partner.', action: 'Check now' },
  waiting: { text: 'Your partner still has to confirm.', action: 'See my request' },
};

function CoupleSection() {
  const router = useRouter();
  const pairing = usePairing();

  if (!pairing.data) return <QueryStatus query={pairing} rows={2} />;
  if (pairing.data.status === 'paired') {
    return <SharedSpace partnerName={pairing.data.partnerName} />;
  }

  const { text, action } = INVITE_COPY[pairing.data.status];
  return (
    <>
      <AppText color="textMuted">{text}</AppText>
      <Button label={action} onPress={() => router.push('/pair')} />
    </>
  );
}
