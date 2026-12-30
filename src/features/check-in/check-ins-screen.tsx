import { useRouter } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Icon } from '@/components/ui/icon';
import { Intro } from '@/components/ui/intro';
import { PressableScale } from '@/components/ui/pressable-scale';
import { QueryStatus } from '@/components/ui/query-status';
import { Reveal } from '@/components/ui/reveal';
import { Screen } from '@/components/ui/screen';
import { SectionTitle } from '@/components/ui/section-title';
import { Radius, Spacing } from '@/constants/theme';
import { groupByDay, startOfMonth, toDayKey } from '@/features/check-in/calendar';
import { useMonthCheckIns, type CheckIn } from '@/features/check-in/check-in-api';
import { CheckInCard } from '@/features/check-in/check-in-card';
import { MonthCalendar } from '@/features/check-in/month-calendar';
import { MonthSummary } from '@/features/check-in/month-summary';

/** Looking back, one month at a time. A record, never a score. */
export function CheckInsScreen() {
  const [month, setMonth] = useState(() => startOfMonth(new Date()));
  const [chosenDay, setChosenDay] = useState<Date | null>(null);
  const query = useMonthCheckIns(month);
  const checkIns = query.data ?? [];

  const today = new Date();
  const isThisMonth = month.getTime() === startOfMonth(today).getTime();
  // Until a day is tapped, show today, or the latest day of an earlier month that has something.
  const latest = checkIns[0] ? new Date(checkIns[0].createdAt) : null;
  const selectedDay = chosenDay ?? (isThisMonth ? today : latest);

  const showMonth = (next: Date) => {
    setMonth(next);
    setChosenDay(null);
  };
  const checkInsByDay = groupByDay(checkIns);

  return (
    <Screen hasHeader>
      <Intro title="Your feelings">Only you can see this. It is a record, not a score.</Intro>
      <Card style={styles.card}>
        <View style={styles.header}>
          <MonthArrow label="Previous month" onPress={() => showMonth(startOfMonth(month, -1))} />
          <AppText
            variant="title"
            accessibilityRole="header"
            accessibilityLiveRegion="polite"
            numberOfLines={1}
            adjustsFontSizeToFit
            style={styles.month}>
            {month.toLocaleDateString(undefined, { month: 'long', year: 'numeric' })}
          </AppText>
          <MonthArrow
            label="Next month"
            isNext
            disabled={isThisMonth}
            onPress={() => showMonth(startOfMonth(month, 1))}
          />
        </View>
        <MonthCalendar
          month={month}
          checkInsByDay={checkInsByDay}
          selectedDay={selectedDay}
          onSelect={setChosenDay}
        />
        {isThisMonth ? null : (
          <Button
            label="Back to this month"
            variant="text"
            onPress={() => showMonth(startOfMonth(today))}
          />
        )}
      </Card>
      {!query.data ? (
        <QueryStatus query={query} rows={1} />
      ) : (
        <>
          {selectedDay ? (
            <DayDetails day={selectedDay} checkIns={checkInsByDay.get(toDayKey(selectedDay)) ?? []} />
          ) : (
            <AppText color="textMuted" style={styles.centered}>
              Nothing saved in this month, and that is fine.
            </AppText>
          )}
          {checkIns.length > 0 ? <MonthSummary checkIns={checkIns} /> : null}
        </>
      )}
    </Screen>
  );
}

type MonthArrowProps = {
  label: string;
  isNext?: boolean;
  disabled?: boolean;
  onPress: () => void;
};

function MonthArrow({ label, isNext = false, disabled = false, onPress }: MonthArrowProps) {
  return (
    <PressableScale
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ disabled }}
      disabled={disabled}
      onPress={onPress}
      style={styles.arrow}>
      <View style={[!isNext && styles.flipped, disabled && styles.disabled]}>
        <Icon name="chevron" size={22} />
      </View>
    </PressableScale>
  );
}

type DayDetailsProps = { day: Date; checkIns: CheckIn[] };

function DayDetails({ day, checkIns }: DayDetailsProps) {
  const router = useRouter();
  const isToday = toDayKey(day) === toDayKey(new Date());

  return (
    <View key={toDayKey(day)} style={styles.day}>
      <SectionTitle
        title={
          isToday
            ? 'Today'
            : day.toLocaleDateString(undefined, { weekday: 'long', day: 'numeric', month: 'long' })
        }
      />
      {checkIns.map((checkIn, index) => (
        <Reveal key={checkIn.id} index={index}>
          <CheckInCard checkIn={checkIn} />
        </Reveal>
      ))}
      {checkIns.length === 0 ? (
        <AppText color="textMuted">
          {isToday ? 'Nothing saved yet today.' : 'No check-in on this day, and that is fine.'}
        </AppText>
      ) : null}
      {isToday ? (
        <Button label="How do I feel now?" onPress={() => router.push('/check-in')} />
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  card: { gap: Spacing.sm, paddingHorizontal: Spacing.sm, borderRadius: Radius.lg },
  header: { flexDirection: 'row', alignItems: 'center' },
  month: { flex: 1, textAlign: 'center' },
  arrow: { width: 44, height: 44, alignItems: 'center', justifyContent: 'center' },
  flipped: { transform: [{ rotate: '180deg' }] },
  disabled: { opacity: 0.3 },
  centered: { textAlign: 'center' },
  day: { gap: Spacing.md },
});
