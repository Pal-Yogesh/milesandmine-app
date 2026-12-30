import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { ErrorText } from '@/components/ui/error-text';
import { Spacing } from '@/constants/theme';
import {
  checkInKey,
  checkInsKey,
  deleteCheckIn,
  describeFeeling,
  NEEDS,
  type CheckIn,
} from '@/features/check-in/check-in-api';
import { FeelingFace } from '@/features/check-in/feeling-face';
import { usePartner } from '@/features/pairing/use-pairing';
import { confirm } from '@/lib/confirm';
import { formatTime } from '@/lib/format-date';

/** One saved moment, with everything that was written down. */
export function CheckInCard({ checkIn }: { checkIn: CheckIn }) {
  const router = useRouter();
  const partner = usePartner();
  const queryClient = useQueryClient();
  const remove = useMutation({
    mutationFn: () => deleteCheckIn(checkIn.id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: checkInsKey }),
  });

  const need = NEEDS.find((option) => option.value === checkIn.need)?.label;

  return (
    <Card style={styles.card}>
      <View style={styles.summary}>
        <FeelingFace feeling={checkIn.feeling} size={52} />
        <View style={styles.copy}>
          <AppText variant="label">{describeFeeling(checkIn)}</AppText>
          <AppText variant="caption" color="textMuted">
            {formatTime(checkIn.createdAt)}
          </AppText>
          <AppText variant="caption">What might help: {need}</AppText>
        </View>
      </View>
      {checkIn.note ? <AppText>{checkIn.note}</AppText> : null}
      <ErrorText error={remove.error} />
      <View style={styles.actions}>
        {partner ? (
          <Button
            label="Share"
            accessibilityLabel={`Share with ${partner.partnerName}`}
            variant="text"
            onPress={() => {
              queryClient.setQueryData(checkInKey(checkIn.id), checkIn);
              router.push({ pathname: '/share-feeling', params: { id: checkIn.id } });
            }}
          />
        ) : null}
        <Button
          label="Delete"
          variant="text"
          loading={remove.isPending}
          onPress={() =>
            confirm({
              title: 'Delete this check-in?',
              message: 'You cannot get it back.',
              confirmLabel: 'Delete',
              onConfirm: () => remove.mutate(),
            })
          }
        />
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  /** The text button at the bottom brings its own space. */
  card: { gap: Spacing.sm, paddingBottom: 0 },
  summary: { flexDirection: 'row', alignItems: 'center', gap: Spacing.md },
  actions: { flexDirection: 'row', justifyContent: 'center' },
  copy: { flex: 1, gap: 2 },
});
