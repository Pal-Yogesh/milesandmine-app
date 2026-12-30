import { useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { Button } from '@/components/ui/button';
import { Intro } from '@/components/ui/intro';
import { QueryStatus } from '@/components/ui/query-status';
import { Screen } from '@/components/ui/screen';
import { ToggleRow } from '@/components/ui/toggle-row';
import { Spacing } from '@/constants/theme';
import { FeelingBubble } from '@/features/chat/feeling-bubble';
import { useOutbox } from '@/features/chat/outbox-store';
import { toFeelingText, toSharedFeeling } from '@/features/chat/shared-feeling';
import { useCheckIn, type CheckIn } from '@/features/check-in/check-in-api';
import { usePartner, type Partner } from '@/features/pairing/use-pairing';

/** Shows exactly what the partner will get. Nothing is sent before the button is pressed. */
export function ShareFeelingScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const partner = usePartner();
  const checkIn = useCheckIn(id);

  return (
    <Screen hasHeader>
      {!checkIn.data ? (
        <QueryStatus query={checkIn} />
      ) : partner ? (
        <Preview checkIn={checkIn.data} partner={partner} />
      ) : (
        <AppText color="textMuted">This check-in cannot be shared right now.</AppText>
      )}
    </Screen>
  );
}

function Preview({ checkIn, partner }: { checkIn: CheckIn; partner: Partner }) {
  const router = useRouter();
  const send = useOutbox((state) => state.send);
  const [withNeed, setWithNeed] = useState(true);
  // Notes are often written for oneself, so sharing one is a separate choice.
  const [withNote, setWithNote] = useState(false);
  const shared = toSharedFeeling(checkIn, { need: withNeed, note: withNote });

  return (
    <>
      <Intro title={`Share with ${partner.partnerName}?`}>
        This is exactly what they will see in your chat.
      </Intro>
      <View style={styles.preview}>
        <FeelingBubble shared={shared} title="You feel" />
      </View>
      <ToggleRow
        label="Include what might help"
        description="So they know what to do"
        value={withNeed}
        onChange={setWithNeed}
      />
      {checkIn.note ? (
        <ToggleRow
          label="Include my note"
          description="Read it once more above before you send it"
          value={withNote}
          onChange={setWithNote}
        />
      ) : null}
      <AppText variant="caption" color="textMuted">
        Only this copy is shared. Your check-ins stay private, and you can delete the copy from the
        chat.
      </AppText>
      <Button
        label={`Send to ${partner.partnerName}`}
        onPress={() => {
          send(partner.coupleId, { text: toFeelingText(shared), feeling: shared });
          router.dismissTo('/chat');
        }}
      />
      <Button label="Keep it private" variant="text" onPress={() => router.back()} />
    </>
  );
}

const styles = StyleSheet.create({ preview: { marginVertical: Spacing.sm } });
