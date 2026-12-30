import { useRouter } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { Avatar, AvatarPair } from '@/components/ui/avatar';
import { NavRow } from '@/components/ui/nav-row';
import { PictureTile } from '@/components/ui/picture-tile';
import { Reveal } from '@/components/ui/reveal';
import { Screen } from '@/components/ui/screen';
import { TileGrid } from '@/components/ui/tile-grid';
import { Spacing } from '@/constants/theme';
import { PartnerCareNote } from '@/features/care-note/partner-care-note';
import { FeelingCard } from '@/features/check-in/feeling-card';
import { formatCountdown, sortByNext } from '@/features/dates/countdown';
import { useDates } from '@/features/dates/dates-api';
import type { Focus } from '@/features/focus/focus-options';
import { MomentCard } from '@/features/home/moment-card';
import { ConnectCard } from '@/features/pairing/connect-card';
import { usePartner } from '@/features/pairing/use-pairing';
import { getQuestionStatus, useDailyQuestion } from '@/features/question/question-api';
import { useSession } from '@/features/session/session-provider';
import { getPromptOfTheDay } from '@/features/writing/prompts';

/** Only what matters today. Everything else has its own tab. */
export function HomeScreen() {
  const { profile } = useSession();
  const partner = usePartner();
  const name = profile?.displayName ?? '';
  const focus = profile?.focus ?? 'couple';
  const isCouple = focus === 'couple';

  return (
    <Screen ambient>
      <Reveal style={styles.header}>
        <View style={styles.greeting}>
          <AppText color="textMuted">{getGreeting()}</AppText>
          <AppText variant="display" accessibilityRole="header" numberOfLines={1}>
            {name}
          </AppText>
        </View>
        {partner ? (
          <AvatarPair name={name} partnerName={partner.partnerName} />
        ) : (
          <Avatar name={name} />
        )}
      </Reveal>
      {partner ? <PartnerCareNote partner={partner} /> : null}
      <Reveal index={1}>
        {partner ? <TodayTogether /> : isCouple ? <ConnectCard /> : <TodayAlone focus={focus} />}
      </Reveal>
      <Reveal index={2}>
        <FeelingCard />
      </Reveal>
      {isCouple ? null : <Shortcuts />}
    </Screen>
  );
}

function getGreeting(hour = new Date().getHours()): string {
  if (hour >= 5 && hour < 12) return 'Good morning';
  return hour >= 12 && hour < 17 ? 'Good afternoon' : 'Good evening';
}

function TodayTogether() {
  const router = useRouter();
  const question = useDailyQuestion();
  const dates = useDates();
  const next = dates.data && sortByNext(dates.data)[0];

  return (
    <View style={styles.group}>
      <MomentCard
        label="Today’s question"
        title={question.data?.question ?? 'Answer on your own, then open both together'}
        action={getQuestionStatus(question.data)}
        onPress={() => router.push('/question')}
      />
      {next && next.days >= 0 ? (
        <NavRow
          icon="calendar"
          label={next.title}
          value={formatCountdown(next.days)}
          onPress={() => router.push('/dates')}
        />
      ) : null}
    </View>
  );
}

function TodayAlone({ focus }: { focus: Focus }) {
  const router = useRouter();
  const prompt = getPromptOfTheDay(focus);

  return (
    <MomentCard
      label="Something to write about"
      title={prompt}
      action="Start writing"
      onPress={() =>
        router.push({
          pathname: '/writing/[kind]/[id]',
          params: { kind: 'journal', id: 'new', prompt },
        })
      }
    />
  );
}

function Shortcuts() {
  const router = useRouter();

  return (
    <TileGrid>
      <PictureTile
        picture="letter"
        label="Want to message them?"
        value="Write it here first, unsent"
        onPress={() =>
          router.push({ pathname: '/writing/[kind]/[id]', params: { kind: 'letters', id: 'new' } })
        }
      />
      <PictureTile
        picture="breathe"
        label="Take a pause"
        value="Breathe for a minute"
        onPress={() => router.push('/breathe')}
      />
    </TileGrid>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
    marginBottom: Spacing.sm,
  },
  greeting: { flex: 1 },
  group: { gap: Spacing.md },
});
