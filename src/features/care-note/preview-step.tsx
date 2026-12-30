import { randomUUID } from 'expo-crypto';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { Button } from '@/components/ui/button';
import { ErrorText } from '@/components/ui/error-text';
import { Picture } from '@/components/ui/picture';
import { PressableScale } from '@/components/ui/pressable-scale';
import { Segmented } from '@/components/ui/segmented';
import { StepGuide } from '@/components/ui/step-guide';
import { Radius, Spacing } from '@/constants/theme';
import { useShareCareNote } from '@/features/care-note/care-note-api';
import {
  DURATIONS,
  GESTURES,
  type Gesture,
  type Hours,
} from '@/features/care-note/care-note-options';
import { CareNotePaper } from '@/features/care-note/care-note-paper';
import { useSession } from '@/features/session/session-provider';
import { useColors } from '@/providers/theme-context';

const HOUR_MS = 60 * 60 * 1000;

type PreviewStepProps = { text: string; partnerName: string; onShared: () => void };

/** Exactly what the partner will see, with the last choices next to it. */
export function PreviewStep({ text, partnerName, onShared }: PreviewStepProps) {
  const colors = useColors();
  const { profile } = useSession();
  const share = useShareCareNote();
  // One id for this note: pressing Share again after an error cannot share it twice.
  const [id] = useState(() => randomUUID());
  const [openedAt] = useState(() => Date.now());
  const [gesture, setGesture] = useState<Gesture | null>(null);
  const [hours, setHours] = useState<Hours>(12);
  const expiresAt = new Date(openedAt + hours * HOUR_MS).toISOString();

  return (
    <>
      <StepGuide
        picture="care"
        title="Before you share"
        hint={`This is exactly what ${partnerName} will see.`}
      />
      <CareNotePaper
        title={`A care note from ${profile?.displayName ?? 'you'}`}
        note={{ text: text.trim(), gesture, expiresAt }}
      />
      <AppText variant="label">What would help? (optional)</AppText>
      <View style={styles.gestures}>
        {GESTURES.map(({ value, label, picture }) => {
          const isSelected = value === gesture;
          return (
            <PressableScale
              key={value}
              accessibilityRole="button"
              accessibilityLabel={label}
              accessibilityState={{ selected: isSelected }}
              onPress={() => setGesture(isSelected ? null : value)}
              style={[
                styles.gesture,
                {
                  backgroundColor: colors.surface,
                  borderColor: isSelected ? colors.accent : colors.surface,
                },
              ]}>
              <Picture name={picture} size={44} />
              <AppText variant="caption">{label}</AppText>
            </PressableScale>
          );
        })}
      </View>
      <AppText variant="label">How long should it stay?</AppText>
      <Segmented
        label="How long should it stay"
        options={DURATIONS}
        value={hours}
        onChange={setHours}
      />
      <ErrorText error={share.error} />
      <Button
        label={`Share with ${partnerName}`}
        loading={share.isPending}
        onPress={() =>
          share.mutate({ id, text: text.trim(), gesture, hours }, { onSuccess: onShared })
        }
      />
      <AppText variant="caption" color="textMuted">
        It disappears by itself, and you can take it down at any time.
      </AppText>
    </>
  );
}

const styles = StyleSheet.create({
  gestures: { flexDirection: 'row', gap: Spacing.sm, marginBottom: Spacing.sm },
  gesture: {
    flex: 1,
    alignItems: 'center',
    gap: Spacing.xs,
    paddingVertical: Spacing.sm,
    borderRadius: Radius.md,
    borderWidth: 1.5,
  },
});
