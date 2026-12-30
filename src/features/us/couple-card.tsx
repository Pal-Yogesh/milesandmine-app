import { useRouter } from 'expo-router';
import { Image, StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { AvatarPair } from '@/components/ui/avatar';
import { HeroCard } from '@/components/ui/hero-card';
import { Icon } from '@/components/ui/icon';
import { PressableScale } from '@/components/ui/pressable-scale';
import { Spacing } from '@/constants/theme';
import { getDaysSince } from '@/features/dates/countdown';

type CoupleCardProps = {
  name: string;
  partnerName: string;
  /** The name the couple chose, if any. */
  title: string | null;
  since: string | undefined;
};

export function CoupleCard({ name, partnerName, title, since }: CoupleCardProps) {
  const router = useRouter();

  return (
    <HeroCard style={styles.card}>
      <View>
        <AvatarPair name={name} partnerName={partnerName} size={84} isOnHero />
        <Image
          accessible={false}
          source={require('@/assets/images/heart-full.png')}
          style={styles.heart}
        />
      </View>
      <AppText variant="display" color="onHero" accessibilityRole="header" style={styles.centered}>
        {title ?? `You and ${partnerName}`}
      </AppText>
      {since ? (
        <AppText color="heroAccent" style={styles.centered}>
          {describeSince(getDaysSince(since))}
        </AppText>
      ) : null}
      <PressableScale
        accessibilityRole="button"
        accessibilityLabel="Change our name and colours"
        onPress={() => router.push('/space')}
        style={styles.edit}>
        <Icon name="pen" size={20} color="heroAccent" />
      </PressableScale>
    </HeroCard>
  );
}

function describeSince(days: number): string {
  if (days <= 0) return 'Connected today';
  return days === 1 ? 'Connected for 1 day' : `Connected for ${days} days`;
}

const HEART_SIZE = 34;

const styles = StyleSheet.create({
  card: { alignItems: 'center', paddingVertical: Spacing.xl },
  heart: {
    position: 'absolute',
    bottom: -8,
    left: '50%',
    marginLeft: -HEART_SIZE / 2,
    width: HEART_SIZE,
    height: HEART_SIZE,
  },
  centered: { textAlign: 'center' },
  edit: {
    position: 'absolute',
    top: Spacing.sm,
    right: Spacing.sm,
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
