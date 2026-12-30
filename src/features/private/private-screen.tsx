import { useRouter } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { Icon } from '@/components/ui/icon';
import { PictureTile } from '@/components/ui/picture-tile';
import { Reveal } from '@/components/ui/reveal';
import { Screen } from '@/components/ui/screen';
import { TileGrid } from '@/components/ui/tile-grid';
import { Spacing } from '@/constants/theme';
import { WeekCard } from '@/features/private/week-card';
import { useSession } from '@/features/session/session-provider';
import { useColors } from '@/providers/theme-context';

export function PrivateScreen() {
  const router = useRouter();
  const colors = useColors();
  const { profile } = useSession();

  return (
    <Screen ambient>
      <View style={styles.header}>
        <View style={styles.copy}>
          <AppText variant="display" accessibilityRole="header">
            Just for you
          </AppText>
          <AppText color="textMuted">Nobody else can see this page.</AppText>
        </View>
        <View style={[styles.lock, { backgroundColor: colors.surface }]}>
          <Icon name="lock" />
        </View>
      </View>
      <Reveal index={1}>
        <WeekCard />
      </Reveal>
      <Reveal index={2}>
        <PictureTile
          isWide
          picture="journal"
          label="Journal"
          value="Write down whatever is on your mind"
          onPress={() => router.push({ pathname: '/writing/[kind]', params: { kind: 'journal' } })}
        />
      </Reveal>
      <TileGrid>
        <PictureTile
          picture="letter"
          label="Unsent letters"
          value="Say it without sending"
          onPress={() => router.push({ pathname: '/writing/[kind]', params: { kind: 'letters' } })}
        />
        <PictureTile
          picture="breathe"
          label="Breathe"
          value="Slow down for a minute"
          onPress={() => router.push('/breathe')}
        />
      </TileGrid>
      <PictureTile
        isWide
        picture="sorting"
        label="Facts or guesses"
        value="Overthinking? Sort what you know from what you fear"
        onPress={() => router.push('/facts-or-guesses')}
      />
      {profile?.focus === 'couple' ? (
        <PictureTile
          isWide
          picture="understand"
          label="Understand me"
          value="Put a need into words, then keep it or share it"
          onPress={() => router.push('/understand-me')}
        />
      ) : null}
      <PictureTile
        isWide
        picture="care"
        label="Urgent help"
        value="Numbers to call when it cannot wait"
        onPress={() => router.push('/help')}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: 'row', alignItems: 'center', gap: Spacing.md, marginBottom: Spacing.sm },
  copy: { flex: 1 },
  lock: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
