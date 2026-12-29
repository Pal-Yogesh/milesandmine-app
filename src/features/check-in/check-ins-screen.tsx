import { useMutation, useQueryClient } from '@tanstack/react-query';
import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { Button } from '@/components/ui/button';
import { ErrorText } from '@/components/ui/error-text';
import { Intro } from '@/components/ui/intro';
import { PagedList } from '@/components/ui/paged-list';
import { Colors, Radius, Spacing } from '@/constants/theme';
import {
  checkInsKey,
  deleteCheckIn,
  FEELINGS,
  NEEDS,
  useCheckIns,
  type CheckIn,
} from '@/features/check-in/check-in-api';
import { confirm } from '@/lib/confirm';
import { formatDateTime } from '@/lib/format-date';

export function CheckInsScreen() {
  const checkIns = useCheckIns();

  return (
    <PagedList
      query={checkIns}
      header={
        <Intro title="Past check-ins">A record for you to look back on. It is not a score.</Intro>
      }
      emptyText="Your check-ins will appear here."
      renderItem={(checkIn) => <CheckInCard checkIn={checkIn} />}
    />
  );
}

function CheckInCard({ checkIn }: { checkIn: CheckIn }) {
  const queryClient = useQueryClient();
  const remove = useMutation({
    mutationFn: () => deleteCheckIn(checkIn.id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: checkInsKey }),
  });

  const feeling = FEELINGS.find((option) => option.value === checkIn.feeling)?.label;
  const need = NEEDS.find((option) => option.value === checkIn.need)?.label;

  return (
    <View style={styles.card}>
      <AppText variant="caption" color="textMuted">
        {formatDateTime(checkIn.createdAt)}
      </AppText>
      <AppText variant="label">
        {feeling}, {checkIn.intensity} out of 5
      </AppText>
      <AppText variant="caption">What might help: {need}</AppText>
      {checkIn.note ? <AppText>{checkIn.note}</AppText> : null}
      <ErrorText error={remove.error} />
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
  );
}

const styles = StyleSheet.create({
  card: {
    gap: Spacing.xs,
    padding: Spacing.md,
    paddingBottom: 0,
    borderRadius: Radius.md,
    backgroundColor: Colors.surface,
  },
});
