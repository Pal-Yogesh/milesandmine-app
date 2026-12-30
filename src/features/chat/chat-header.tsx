import { useRouter } from 'expo-router';
import { StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AppText } from '@/components/ui/app-text';
import { AvatarPair } from '@/components/ui/avatar';
import { Icon } from '@/components/ui/icon';
import { PressableScale } from '@/components/ui/pressable-scale';
import { Spacing } from '@/constants/theme';
import { formatCountdown, sortByNext } from '@/features/dates/countdown';
import { useDates } from '@/features/dates/dates-api';
import { useSession } from '@/features/session/session-provider';
import { useColors } from '@/providers/theme-context';

/** Who the chat is with, and the next day the two are looking forward to. */
export function ChatHeader({ partnerName }: { partnerName: string }) {
  const router = useRouter();
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { profile } = useSession();
  const dates = useDates();
  const next = sortByNext(dates.data ?? []).find(({ days }) => days >= 0);

  return (
    <View
      style={[
        styles.header,
        { paddingTop: insets.top + Spacing.sm, backgroundColor: colors.surface },
      ]}>
      <AvatarPair name={profile?.displayName ?? ''} partnerName={partnerName} size={40} />
      <View style={styles.copy}>
        <AppText variant="title" accessibilityRole="header" numberOfLines={1}>
          {partnerName}
        </AppText>
        <AppText variant="caption" color="textMuted" numberOfLines={1}>
          {next
            ? `${next.title}: ${formatCountdown(next.days).toLowerCase()}`
            : 'Just the two of you'}
        </AppText>
      </View>
      <PressableScale
        accessibilityRole="button"
        accessibilityLabel="Today’s question"
        onPress={() => router.push('/question')}
        style={[styles.button, { backgroundColor: colors.background }]}>
        <Icon name="question" />
      </PressableScale>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
    paddingHorizontal: Spacing.md,
    paddingBottom: Spacing.sm + 4,
  },
  copy: { flex: 1 },
  button: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
