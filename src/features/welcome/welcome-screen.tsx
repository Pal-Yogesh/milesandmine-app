import { useRouter } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { Logo } from '@/components/logo';
import { AppText } from '@/components/ui/app-text';
import { Button } from '@/components/ui/button';
import { Screen } from '@/components/ui/screen';
import { Spacing } from '@/constants/theme';

export function WelcomeScreen() {
  const router = useRouter();

  return (
    <Screen>
      <View style={styles.hero}>
        <Logo />
        <View style={styles.copy}>
          <AppText variant="display" accessibilityRole="header" style={styles.centered}>
            Close, even with{'\n'}miles between
          </AppText>
          <AppText color="textMuted" style={styles.centered}>
            A shared space for the two of you, and a quiet one that is only yours.
          </AppText>
        </View>
      </View>

      <View style={styles.actions}>
        <Button label="Get started" onPress={() => router.push('/age-check')} />
        <Button
          label="I already have an account"
          variant="text"
          onPress={() => router.push('/sign-in')}
        />
        <AppText variant="caption" color="textMuted" style={styles.centered}>
          For adults aged 18 and over
        </AppText>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  hero: { flex: 1, justifyContent: 'center', gap: Spacing.xl },
  copy: { gap: Spacing.md },
  actions: { gap: Spacing.sm },
  centered: { textAlign: 'center' },
});
