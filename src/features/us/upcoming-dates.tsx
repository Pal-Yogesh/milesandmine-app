import { useRouter } from 'expo-router';
import { ScrollView, StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { Icon } from '@/components/ui/icon';
import { PictureTile } from '@/components/ui/picture-tile';
import { PressableScale } from '@/components/ui/pressable-scale';
import { SectionTitle } from '@/components/ui/section-title';
import { Radius, Spacing } from '@/constants/theme';
import { formatCountdown, sortByNext } from '@/features/dates/countdown';
import { useDates } from '@/features/dates/dates-api';
import { useColors } from '@/providers/theme-context';

const DATES_SHOWN = 6;

/** The next dates as a row of countdowns to swipe through. */
export function UpcomingDates() {
  const router = useRouter();
  const colors = useColors();
  const dates = useDates();
  const upcoming = sortByNext(dates.data ?? [])
    .filter(({ days }) => days >= 0)
    .slice(0, DATES_SHOWN);

  return (
    <View style={styles.section}>
      <SectionTitle
        title="Coming up"
        action={
          dates.data?.length
            ? { label: 'See all', onPress: () => router.push('/dates') }
            : undefined
        }
      />
      {upcoming.length === 0 ? (
        <PictureTile
          isWide
          picture="calendar"
          label="Add a date"
          value="A birthday, an anniversary or your next plan"
          onPress={() => router.push('/add-date')}
        />
      ) : (
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.scroller}
          contentContainerStyle={styles.row}>
          {upcoming.map(({ id, title, days }) => (
            <PressableScale
              key={id}
              accessibilityRole="button"
              accessibilityLabel={`${title}. ${formatCountdown(days)}`}
              onPress={() => router.push('/dates')}
              style={[styles.date, { backgroundColor: colors.surface }]}>
              <AppText variant={days < 2 ? 'title' : 'code'} color="accent">
                {days < 2 ? formatCountdown(days) : days}
              </AppText>
              <View>
                {days < 2 ? null : (
                  <AppText variant="caption" color="textMuted">
                    days to go
                  </AppText>
                )}
                <AppText variant="label" numberOfLines={2}>
                  {title}
                </AppText>
              </View>
            </PressableScale>
          ))}
          <PressableScale
            accessibilityRole="button"
            accessibilityLabel="Add a date"
            onPress={() => router.push('/add-date')}
            style={[styles.date, styles.add, { borderColor: colors.border }]}>
            <Icon name="plus" size={28} />
            <AppText variant="label" color="accent">
              Add a date
            </AppText>
          </PressableScale>
        </ScrollView>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  section: { gap: Spacing.sm },
  /** Lets the cards slide to the edges of the screen. */
  scroller: { marginHorizontal: -Spacing.lg },
  row: { gap: Spacing.sm + 4, paddingHorizontal: Spacing.lg },
  date: {
    width: 148,
    minHeight: 148,
    justifyContent: 'space-between',
    padding: Spacing.md,
    borderRadius: Radius.lg,
  },
  add: {
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.sm,
    borderWidth: 1.5,
    borderStyle: 'dashed',
  },
});
