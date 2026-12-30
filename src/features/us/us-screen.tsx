import { useRouter } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { Intro } from '@/components/ui/intro';
import { PictureTile } from '@/components/ui/picture-tile';
import { Reveal } from '@/components/ui/reveal';
import { Screen } from '@/components/ui/screen';
import { SectionTitle } from '@/components/ui/section-title';
import { TileGrid } from '@/components/ui/tile-grid';
import { Spacing } from '@/constants/theme';
import { useCareNotes } from '@/features/care-note/care-note-api';
import { useOutbox } from '@/features/chat/outbox-store';
import { STICKERS } from '@/features/chat/stickers';
import { ConnectCard } from '@/features/pairing/connect-card';
import { usePairing } from '@/features/pairing/use-pairing';
import { useSession } from '@/features/session/session-provider';
import { CoupleCard } from '@/features/us/couple-card';
import { QuestionCard } from '@/features/us/question-card';
import { UpcomingDates } from '@/features/us/upcoming-dates';

/** Everything the two people share, apart from the chat. */
export function UsScreen() {
  const router = useRouter();
  const { profile } = useSession();
  const pairing = usePairing();

  if (pairing.data?.status !== 'paired') {
    return (
      <Screen ambient>
        <Intro title="Us">Daily questions and important dates, shared by the two of you.</Intro>
        <ConnectCard />
      </Screen>
    );
  }

  const { coupleId, partnerName, space, since } = pairing.data;

  return (
    <Screen ambient>
      <Reveal>
        <CoupleCard
          name={profile?.displayName ?? ''}
          partnerName={partnerName}
          title={space.name}
          since={since}
        />
      </Reveal>
      <Reveal index={1}>
        <QuestionCard />
      </Reveal>
      <Reveal index={2}>
        <UpcomingDates />
      </Reveal>
      <PictureTile
        isWide
        picture="understand"
        label="Understand me"
        value="Find kind words for something that is hard to say"
        onPress={() => router.push('/understand-me')}
      />
      <SmallGestures coupleId={coupleId} partnerName={partnerName} />
    </Screen>
  );
}

function CareNoteTile({ partnerName }: { partnerName: string }) {
  const router = useRouter();
  const mine = useCareNotes().data?.mine;
  const status = mine?.seenAt ? `${partnerName} has seen it` : 'Shared, not seen yet';

  return (
    <PictureTile
      picture="careNote"
      label={mine ? 'Your care note' : 'Care note'}
      value={mine ? status : 'Say what would help today'}
      onPress={() => router.push('/care-note')}
    />
  );
}

function SmallGestures({ coupleId, partnerName }: { coupleId: string; partnerName: string }) {
  const router = useRouter();
  const send = useOutbox((state) => state.send);

  return (
    <View style={styles.section}>
      <SectionTitle title="Small gestures" />
      <TileGrid>
        <PictureTile
          picture="hug"
          label="Send a hug"
          value={`${partnerName} gets it in the chat`}
          onPress={() => {
            send(coupleId, { text: STICKERS.hug.text, sticker: 'hug' });
            router.navigate('/chat');
          }}
        />
        <PictureTile
          picture="feelings"
          label="Share a feeling"
          value="You see it before it is sent"
          onPress={() => router.push('/check-in')}
        />
        <PictureTile
          picture="thanks"
          label="Say thank you"
          value="A card with a flower"
          onPress={() => router.push('/thank-you')}
        />
        <CareNoteTile partnerName={partnerName} />
      </TileGrid>
    </View>
  );
}

const styles = StyleSheet.create({ section: { gap: Spacing.sm } });
