import { useRouter } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { Avatar, AvatarPair } from '@/components/ui/avatar';
import { HeroCard } from '@/components/ui/hero-card';
import { Icon } from '@/components/ui/icon';
import { PressableScale } from '@/components/ui/pressable-scale';
import { Spacing } from '@/constants/theme';

type ProfileCardProps = { name: string; partnerName: string | null };

export function ProfileCard({ name, partnerName }: ProfileCardProps) {
  const router = useRouter();

  return (
    <PressableScale
      accessibilityRole="button"
      accessibilityLabel={`${name}. Change your name`}
      onPress={() => router.push('/change-name')}>
      <HeroCard style={styles.card}>
        {partnerName ? (
          <AvatarPair name={name} partnerName={partnerName} size={48} isOnHero />
        ) : (
          <Avatar name={name} size={64} />
        )}
        <View style={styles.copy}>
          <AppText variant="title" color="onHero" numberOfLines={1}>
            {name}
          </AppText>
          <AppText variant="caption" color="heroAccent" numberOfLines={2}>
            {partnerName ? `Connected with ${partnerName}` : 'Tap to change your name'}
          </AppText>
        </View>
        <Icon name="pen" size={20} color="heroAccent" />
      </HeroCard>
    </PressableScale>
  );
}

const styles = StyleSheet.create({
  card: { flexDirection: 'row', alignItems: 'center', gap: Spacing.md },
  copy: { flex: 1, gap: 2 },
});
