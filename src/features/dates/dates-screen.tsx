import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { Button } from '@/components/ui/button';
import { ErrorText } from '@/components/ui/error-text';
import { Intro } from '@/components/ui/intro';
import { QueryStatus } from '@/components/ui/query-status';
import { Screen } from '@/components/ui/screen';
import { Colors, Radius, Spacing } from '@/constants/theme';
import { formatCountdown, sortByNext } from '@/features/dates/countdown';
import { datesKey, deleteDate, useDates } from '@/features/dates/dates-api';
import { confirm } from '@/lib/confirm';
import { formatDay } from '@/lib/format-date';

export function DatesScreen() {
  const router = useRouter();
  const dates = useDates();

  return (
    <Screen hasHeader>
      <Intro title="Our dates">
        Birthdays, anniversaries and plans. You both see and can change this list.
      </Intro>
      <Button label="Add a date" onPress={() => router.push('/add-date')} />
      {!dates.data ? <QueryStatus query={dates} /> : null}
      {dates.data?.length === 0 ? (
        <AppText color="textMuted">Add the next day you are looking forward to.</AppText>
      ) : null}
      {dates.data ? sortByNext(dates.data).map((item) => <DateCard key={item.id} {...item} />) : null}
    </Screen>
  );
}

type DateCardProps = ReturnType<typeof sortByNext>[number];

function DateCard({ id, title, date, repeatsYearly, days }: DateCardProps) {
  const queryClient = useQueryClient();
  const remove = useMutation({
    mutationFn: () => deleteDate(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: datesKey }),
  });

  return (
    <View style={styles.card}>
      <AppText variant="wordmark" color={days < 0 ? 'textMuted' : 'accent'}>
        {formatCountdown(days)}
      </AppText>
      <AppText variant="label">{title}</AppText>
      <AppText variant="caption" color="textMuted">
        {formatDay(date)}
        {repeatsYearly ? ', every year' : ''}
      </AppText>
      <ErrorText error={remove.error} />
      <Button
        label="Remove"
        accessibilityLabel={`Remove ${title}`}
        variant="text"
        loading={remove.isPending}
        onPress={() =>
          confirm({
            title: `Remove “${title}”?`,
            message: 'It disappears for both of you.',
            confirmLabel: 'Remove',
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
