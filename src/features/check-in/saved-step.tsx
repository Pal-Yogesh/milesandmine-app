import { useRouter, type Href } from 'expo-router';
import { StyleSheet } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { Button } from '@/components/ui/button';
import { Reveal } from '@/components/ui/reveal';
import { Spacing } from '@/constants/theme';
import {
  describeFeeling,
  type CheckIn,
  type Feeling,
  type Need,
} from '@/features/check-in/check-in-api';
import { FeelingFace } from '@/features/check-in/feeling-face';
import { usePartner } from '@/features/pairing/use-pairing';

const HARD_FEELINGS: Feeling[] = ['lonely', 'anxious', 'sad', 'angry', 'confused'];

const NEW_ENTRY: Href = {
  pathname: '/writing/[kind]/[id]',
  params: { kind: 'journal', id: 'new' },
};

/** One small thing to do next. Needs that call for a break get none. */
const SUGGESTIONS: Partial<Record<Need, { label: string; href: Href }>> = {
  writing: { label: 'Write in my journal', href: NEW_ENTRY },
  listening: { label: 'Write it down first', href: NEW_ENTRY },
  space: { label: 'Take a breathing pause', href: '/breathe' },
  unsure: { label: 'Take a breathing pause', href: '/breathe' },
};

export function SavedStep({ checkIn }: { checkIn: CheckIn }) {
  const router = useRouter();
  const partner = usePartner();
  const suggestion = SUGGESTIONS[checkIn.need];
  const isHard = checkIn.intensity >= 4 && HARD_FEELINGS.includes(checkIn.feeling);

  return (
    <>
      <Reveal style={styles.picture}>
        <FeelingFace feeling={checkIn.feeling} size={120} />
        <AppText variant="display" accessibilityRole="header" style={styles.centered}>
          {describeFeeling(checkIn)}
        </AppText>
        <AppText color="textMuted" style={styles.centered}>
          Saved, only for you. Thank you for taking a moment.
        </AppText>
      </Reveal>
      <Button label="Done" onPress={() => router.back()} />
      {partner ? (
        <Button
          label={`Share with ${partner.partnerName}`}
          variant="outline"
          onPress={() =>
            router.replace({ pathname: '/share-feeling', params: { id: checkIn.id } })
          }
        />
      ) : null}
      {suggestion ? (
        <Button
          label={suggestion.label}
          variant={partner ? 'text' : 'outline'}
          onPress={() => router.replace(suggestion.href)}
        />
      ) : null}
      {isHard ? (
        <Button
          label="I need help right now"
          variant="text"
          onPress={() => router.replace('/help')}
        />
      ) : null}
    </>
  );
}

const styles = StyleSheet.create({
  picture: { alignItems: 'center', gap: Spacing.md, paddingVertical: Spacing.xl },
  centered: { textAlign: 'center' },
});
