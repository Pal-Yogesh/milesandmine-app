import { useRouter } from 'expo-router';
import { useState } from 'react';
import { ScrollView, StyleSheet, useWindowDimensions, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AppText } from '@/components/ui/app-text';
import { Button } from '@/components/ui/button';
import { Reveal } from '@/components/ui/reveal';
import { ContentWidth, Spacing, Typography } from '@/constants/theme';
import { MeetingScene } from '@/features/welcome/meeting-scene';

const MIN_SCENE_HEIGHT = 250;
/** Narrower phones get the smaller heading, so it stays on two lines. */
const LARGE_HEADING_WIDTH = 360;

export function WelcomeScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const window = useWindowDimensions();
  const [scene, setScene] = useState<{ width: number; height: number } | null>(null);

  return (
    <ScrollView
      alwaysBounceVertical={false}
      contentContainerStyle={[styles.page, { paddingBottom: insets.bottom + Spacing.md }]}>
      <View
        style={styles.scene}
        onLayout={({ nativeEvent: { layout } }) =>
          setScene({ width: layout.width, height: layout.height })
        }>
        {scene ? (
          <MeetingScene
            {...scene}
            topInset={insets.top + Spacing.md + Typography.wordmark.lineHeight + Spacing.sm}
          />
        ) : null}
        <AppText
          variant="wordmark"
          color="accent"
          style={[styles.wordmark, { top: insets.top + Spacing.md }]}>
          Miles & Mine
        </AppText>
      </View>

      <View style={styles.content}>
        <Reveal index={5} style={styles.copy}>
          <AppText
            variant={window.width >= LARGE_HEADING_WIDTH ? 'hero' : 'display'}
            accessibilityRole="header"
            style={styles.centered}>
            Close, even with{'\n'}miles between
          </AppText>
          <AppText color="textMuted" style={styles.centered}>
            A shared space for the two of you, and a quiet one that is only yours.
          </AppText>
        </Reveal>

        <Reveal index={8} style={styles.actions}>
          <Button label="Get started" onPress={() => router.push('/age-check')} />
          <Button
            label="I already have an account"
            variant="outline"
            onPress={() => router.push('/sign-in')}
          />
          <AppText variant="caption" color="textMuted" style={styles.centered}>
            For adults aged 18 and over
          </AppText>
        </Reveal>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  page: { flexGrow: 1 },
  scene: { flex: 1, minHeight: MIN_SCENE_HEIGHT },
  wordmark: { position: 'absolute', alignSelf: 'center' },
  content: {
    width: '100%',
    maxWidth: ContentWidth.narrow,
    alignSelf: 'center',
    paddingHorizontal: Spacing.lg,
    gap: Spacing.lg,
  },
  copy: { gap: Spacing.sm },
  actions: { gap: Spacing.sm + Spacing.xs },
  centered: { textAlign: 'center' },
});
