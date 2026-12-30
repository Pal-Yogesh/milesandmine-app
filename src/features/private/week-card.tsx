import { useRouter } from 'expo-router';
import { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { SectionTitle } from '@/components/ui/section-title';
import { Radius, Spacing } from '@/constants/theme';
import { describeFeeling, useCheckIns, type CheckIn } from '@/features/check-in/check-in-api';
import { FeelingFace } from '@/features/check-in/feeling-face';
import { useColors } from '@/providers/theme-context';

const FACE_SIZE = 32;

/** The last seven days, each with the face of its latest check-in. Empty days are fine. */
export function WeekCard() {
  const router = useRouter();
  const colors = useColors();
  const { data, hasNextPage, isFetching, fetchNextPage } = useCheckIns();
  const checkIns = data?.pages.flatMap((page) => page.items) ?? [];
  const days = getLastSevenDays();

  const oldest = checkIns.at(-1);
  const needsMore =
    hasNextPage && !isFetching && oldest !== undefined && new Date(oldest.createdAt) >= days[0];

  useEffect(() => {
    if (needsMore) void fetchNextPage();
  }, [needsMore, fetchNextPage]);

  return (
    <Card style={styles.card}>
      <SectionTitle
        title="Your week"
        action={{ label: 'Calendar', onPress: () => router.push('/check-ins') }}
      />
      <View style={styles.week}>
        {days.map((day, index) => {
          const checkIn = findLatest(checkIns, day);
          const isToday = index === days.length - 1;
          const name = day.toLocaleDateString(undefined, { weekday: 'long' });
          return (
            <View
              key={day.toISOString()}
              accessible
              accessibilityLabel={`${name}: ${checkIn ? describeFeeling(checkIn) : 'no check-in'}`}
              style={styles.day}>
              {checkIn ? (
                <FeelingFace feeling={checkIn.feeling} size={FACE_SIZE} />
              ) : (
                <View
                  style={[styles.empty, { borderColor: isToday ? colors.accent : colors.border }]}
                />
              )}
              <AppText variant="caption" color={isToday ? 'accent' : 'textMuted'}>
                {day.toLocaleDateString(undefined, { weekday: 'short' }).slice(0, 3)}
              </AppText>
            </View>
          );
        })}
      </View>
      <Button label="How do I feel now?" onPress={() => router.push('/check-in')} />
    </Card>
  );
}

/** Midnight of each day, oldest first, ending with today. */
function getLastSevenDays(now = new Date()): Date[] {
  return Array.from(
    { length: 7 },
    (_, index) => new Date(now.getFullYear(), now.getMonth(), now.getDate() - 6 + index),
  );
}

/** Check-ins are sorted newest first. */
const findLatest = (checkIns: CheckIn[], day: Date) =>
  checkIns.find(({ createdAt }) => new Date(createdAt).toDateString() === day.toDateString());

const styles = StyleSheet.create({
  card: { gap: Spacing.sm + 4, borderRadius: Radius.lg },
  week: { flexDirection: 'row', marginBottom: Spacing.xs },
  day: { flex: 1, alignItems: 'center', gap: Spacing.xs },
  empty: {
    width: FACE_SIZE,
    height: FACE_SIZE,
    borderRadius: FACE_SIZE / 2,
    borderWidth: 1.5,
    borderStyle: 'dashed',
  },
});
