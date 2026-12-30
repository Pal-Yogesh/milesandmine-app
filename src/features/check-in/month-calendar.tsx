import { Pressable, StyleSheet, View } from 'react-native';
import Animated, { FadeIn } from 'react-native-reanimated';

import { AppText } from '@/components/ui/app-text';
import { Motion, Radius, Spacing } from '@/constants/theme';
import { getWeeks, toDayKey } from '@/features/check-in/calendar';
import { describeFeeling, type CheckIn } from '@/features/check-in/check-in-api';
import { FeelingFace } from '@/features/check-in/feeling-face';
import { useColors } from '@/providers/theme-context';

const FACE_SIZE = 32;

type MonthCalendarProps = {
  month: Date;
  /** Newest first within each day. */
  checkInsByDay: Map<string, CheckIn[]>;
  selectedDay: Date | null;
  onSelect: (day: Date) => void;
};

/** Each day carries the face of its latest check-in. Days without one stay quietly empty. */
export function MonthCalendar({ month, checkInsByDay, selectedDay, onSelect }: MonthCalendarProps) {
  const weeks = getWeeks(month);
  const weekdays = weeks[1]?.filter((day) => day !== null) ?? [];
  const now = new Date();

  return (
    <Animated.View key={month.toISOString()} entering={FadeIn.duration(Motion.enter)}>
      <View
        accessibilityElementsHidden
        importantForAccessibility="no-hide-descendants"
        style={styles.week}>
        {weekdays.map((day) => (
          <AppText key={day.getDay()} variant="caption" color="textMuted" style={styles.weekday}>
            {day.toLocaleDateString(undefined, { weekday: 'short' }).slice(0, 2)}
          </AppText>
        ))}
      </View>
      {weeks.map((week, weekIndex) => (
        <View key={weekIndex} style={styles.week}>
          {week.map((day, dayIndex) =>
            day ? (
              <DayCell
                key={dayIndex}
                day={day}
                checkIns={checkInsByDay.get(toDayKey(day)) ?? []}
                isToday={toDayKey(day) === toDayKey(now)}
                isFuture={day > now}
                isSelected={selectedDay !== null && toDayKey(day) === toDayKey(selectedDay)}
                onPress={() => onSelect(day)}
              />
            ) : (
              <View key={dayIndex} style={styles.cell} />
            ),
          )}
        </View>
      ))}
    </Animated.View>
  );
}

type DayCellProps = {
  day: Date;
  checkIns: CheckIn[];
  isToday: boolean;
  isFuture: boolean;
  isSelected: boolean;
  onPress: () => void;
};

function DayCell({ day, checkIns, isToday, isFuture, isSelected, onPress }: DayCellProps) {
  const colors = useColors();
  const [latest] = checkIns;
  const date = day.toLocaleDateString(undefined, { weekday: 'long', day: 'numeric', month: 'long' });
  const more = checkIns.length > 1 ? `, and ${checkIns.length - 1} more` : '';

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${date}: ${latest ? describeFeeling(latest) + more : 'no check-in'}`}
      accessibilityState={{ selected: isSelected, disabled: isFuture }}
      disabled={isFuture}
      onPress={onPress}
      style={[
        styles.cell,
        { borderColor: isSelected ? colors.accent : 'transparent' },
        isSelected && { backgroundColor: colors.background },
        isFuture && styles.future,
      ]}>
      <AppText variant="caption" color={isToday ? 'accent' : 'textMuted'} style={styles.number}>
        {day.getDate()}
      </AppText>
      <View style={styles.face}>
        {latest ? (
          <FeelingFace feeling={latest.feeling} size={FACE_SIZE} />
        ) : (
          <View style={[styles.empty, { backgroundColor: colors.border }]} />
        )}
      </View>
      <View
        style={[styles.more, { backgroundColor: more ? colors.accent : 'transparent' }]}
      />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  week: { flexDirection: 'row' },
  weekday: { flex: 1, textAlign: 'center', marginBottom: Spacing.xs },
  cell: {
    flex: 1,
    alignItems: 'center',
    gap: 2,
    paddingVertical: 4,
    borderRadius: Radius.md,
    borderWidth: 1.5,
    borderColor: 'transparent',
  },
  future: { opacity: 0.4 },
  number: { lineHeight: 16 },
  face: { height: FACE_SIZE, alignItems: 'center', justifyContent: 'center' },
  empty: { width: 6, height: 6, borderRadius: 3, opacity: 0.6 },
  /** Shows that the day has more than one check-in. */
  more: { width: 4, height: 4, borderRadius: 2 },
});
