import { useRouter } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { Card } from '@/components/ui/card';
import { Icon } from '@/components/ui/icon';
import { PressableScale } from '@/components/ui/pressable-scale';
import { Radius, Spacing } from '@/constants/theme';
import {
  describeFeeling,
  FEELINGS,
  useCheckIns,
  type CheckIn,
  type Feeling,
} from '@/features/check-in/check-in-api';
import { FeelingFace } from '@/features/check-in/feeling-face';
import { formatTime } from '@/lib/format-date';

const QUICK_FEELINGS: Feeling[] = ['happy', 'calm', 'lonely', 'sad', 'anxious'];

/** On Home: start a check-in with one tap, or see today's latest one. */
export function FeelingCard() {
  const router = useRouter();
  const checkIns = useCheckIns();
  const latest = checkIns.data?.pages[0]?.items[0];

  return (
    <Card style={styles.card}>
      {latest && isToday(latest.createdAt) ? <Latest checkIn={latest} /> : null}
      <View style={styles.heading}>
        <AppText variant="title" accessibilityRole="header">
          How are you feeling{latest && isToday(latest.createdAt) ? ' now' : ''}?
        </AppText>
        <View style={styles.privacy}>
          <Icon name="lock" size={14} color="textMuted" />
          <AppText variant="caption" color="textMuted">
            Only you can see this
          </AppText>
        </View>
      </View>
      <View style={styles.faces}>
        {FEELINGS.filter(({ value }) => QUICK_FEELINGS.includes(value)).map(({ value, label }) => (
          <PressableScale
            key={value}
            accessibilityRole="button"
            accessibilityLabel={`I feel ${label.toLowerCase()}`}
            onPress={() => router.push({ pathname: '/check-in', params: { feeling: value } })}
            style={styles.face}>
            <FeelingFace feeling={value} size={46} />
            <AppText variant="caption" numberOfLines={1} adjustsFontSizeToFit>
              {label}
            </AppText>
          </PressableScale>
        ))}
      </View>
      <PressableScale
        accessibilityRole="button"
        accessibilityLabel="More feelings"
        onPress={() => router.push('/check-in')}
        style={styles.more}>
        <AppText variant="label" color="accent">
          More feelings
        </AppText>
        <Icon name="chevron" size={16} />
      </PressableScale>
    </Card>
  );
}

function Latest({ checkIn }: { checkIn: CheckIn }) {
  const router = useRouter();
  const text = describeFeeling(checkIn);

  return (
    <PressableScale
      accessibilityRole="button"
      accessibilityLabel={`Your last check-in today: ${text}. See past check-ins`}
      onPress={() => router.push('/check-ins')}
      style={styles.latest}>
      <FeelingFace feeling={checkIn.feeling} size={56} />
      <View style={styles.latestText}>
        <AppText variant="caption" color="textMuted">
          Today at {formatTime(checkIn.createdAt)}
        </AppText>
        <AppText variant="label">{text}</AppText>
      </View>
      <Icon name="chevron" size={18} color="textMuted" />
    </PressableScale>
  );
}

const isToday = (isoDateTime: string) =>
  new Date(isoDateTime).toDateString() === new Date().toDateString();

const styles = StyleSheet.create({
  card: {
    gap: Spacing.md,
    paddingTop: Spacing.lg,
    paddingBottom: Spacing.sm,
    borderRadius: Radius.lg,
  },
  latest: { flexDirection: 'row', alignItems: 'center', gap: Spacing.md },
  latestText: { flex: 1 },
  heading: { gap: Spacing.xs },
  privacy: { flexDirection: 'row', alignItems: 'center', gap: Spacing.xs },
  faces: { flexDirection: 'row' },
  face: { flex: 1, alignItems: 'center', gap: Spacing.xs },
  more: {
    minHeight: 44,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.xs,
  },
});
