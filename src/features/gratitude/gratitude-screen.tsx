import { useRouter } from 'expo-router';
import { useCallback, useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { Button } from '@/components/ui/button';
import { IdeaCards } from '@/components/ui/idea-cards';
import { PaperInput } from '@/components/ui/paper-input';
import { Picture } from '@/components/ui/picture';
import { PressableScale } from '@/components/ui/pressable-scale';
import { Screen } from '@/components/ui/screen';
import { SentLetter } from '@/components/ui/sent-letter';
import { StepGuide } from '@/components/ui/step-guide';
import { Fonts, Paper, Radius, Spacing } from '@/constants/theme';
import type { Flower } from '@/features/chat/chat-api';
import { useOutbox } from '@/features/chat/outbox-store';
import { FLOWERS, ThanksCard } from '@/features/chat/thanks-card';
import {
  MAX_THANKS_LENGTH,
  THANKS_IDEAS,
  THANKS_LEAD,
  toThanks,
} from '@/features/gratitude/thanks';
import { usePartner } from '@/features/pairing/use-pairing';
import { useSession } from '@/features/session/session-provider';
import { useColors } from '@/providers/theme-context';

const FLOWER_IDS = Object.keys(FLOWERS) as Flower[];

/** One small thank-you, whenever it comes to mind. */
export function GratitudeScreen() {
  const router = useRouter();
  const partner = usePartner();
  const { profile } = useSession();
  const send = useOutbox((state) => state.send);
  const [reason, setReason] = useState('');
  const [flower, setFlower] = useState<Flower>('rose');
  const [isSent, setIsSent] = useState(false);
  const openChat = useCallback(() => router.dismissTo('/chat'), [router]);

  if (!partner) {
    return (
      <Screen hasHeader>
        <AppText color="textMuted">Connect with your partner first to send a thank-you.</AppText>
      </Screen>
    );
  }

  if (isSent) {
    return (
      <Screen hasHeader>
        <SentLetter picture={flower} partnerName={partner.partnerName} onDone={openChat} />
      </Screen>
    );
  }

  return (
    <Screen hasHeader>
      <StepGuide
        picture="thanks"
        title="Say thank you"
        hint={`Small things count. ${partner.partnerName} gets this card in your chat.`}
      />
      <ThanksCard title={`A thank-you from ${profile?.displayName ?? 'you'}`} flower={flower}>
        <AppText style={styles.lead}>{THANKS_LEAD}</AppText>
        <PaperInput
          accessibilityLabel={THANKS_LEAD}
          placeholder="listening to me last night"
          value={reason}
          onChangeText={setReason}
          maxLength={MAX_THANKS_LENGTH}
          autoCapitalize="none"
          minHeight={56}
        />
      </ThanksCard>
      <FlowerPicker value={flower} onChange={setFlower} />
      <IdeaCards
        ideas={THANKS_IDEAS}
        tint={FLOWERS[flower].tint}
        lead={THANKS_LEAD}
        value={reason}
        onChoose={setReason}
      />
      <Button
        label={`Send to ${partner.partnerName}`}
        disabled={!reason.trim()}
        onPress={() => {
          send(partner.coupleId, { text: toThanks(reason), flower });
          setIsSent(true);
        }}
      />
    </Screen>
  );
}

function FlowerPicker({ value, onChange }: { value: Flower; onChange: (flower: Flower) => void }) {
  const colors = useColors();

  return (
    <View accessibilityRole="radiogroup" accessibilityLabel="Flower" style={styles.flowers}>
      {FLOWER_IDS.map((id) => (
        <PressableScale
          key={id}
          accessibilityRole="radio"
          accessibilityLabel={FLOWERS[id].label}
          accessibilityState={{ checked: id === value }}
          onPress={() => onChange(id)}
          style={[
            styles.flower,
            {
              backgroundColor: colors.surface,
              borderColor: id === value ? colors.accent : colors.surface,
            },
          ]}>
          <Picture name={id} size={52} />
        </PressableScale>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  lead: { fontFamily: Fonts.heading, color: Paper.ink },
  flowers: { flexDirection: 'row', gap: Spacing.sm },
  flower: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: Spacing.sm,
    borderRadius: Radius.md,
    borderWidth: 1.5,
  },
});
