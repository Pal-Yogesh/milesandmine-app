import type { ReactNode } from 'react';
import { Image, StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { Button } from '@/components/ui/button';
import { Reveal } from '@/components/ui/reveal';
import { Screen } from '@/components/ui/screen';
import { TopGlow } from '@/components/ui/top-glow';
import { Spacing } from '@/constants/theme';
import { GoogleButton } from '@/features/auth/google-button';
import { useColors } from '@/providers/theme-context';

const LOGO_SIZE = 76;
/** Room for the transparent header with the back button. */
const HEADER_SPACE = 28;

type AuthPageProps = {
  title: string;
  subtitle: string;
  /** While the email form is being sent. */
  isBusy: boolean;
  /** The email form. */
  children: ReactNode;
  /** The way to the other page, for people who opened the wrong one. */
  other: { question: string; label: string; onPress: () => void };
};

/** The frame both auth pages share: brand, Google, the email form, and a link to the other page. */
export function AuthPage({ title, subtitle, isBusy, children, other }: AuthPageProps) {
  return (
    <Screen backdrop={<TopGlow />}>
      <Reveal style={styles.intro}>
        <Image
          accessible={false}
          source={require('@/assets/images/logo-mark.png')}
          style={styles.logo}
        />
        <AppText variant="display" accessibilityRole="header" style={styles.centered}>
          {title}
        </AppText>
        <AppText color="textMuted" style={styles.centered}>
          {subtitle}
        </AppText>
      </Reveal>

      <Reveal index={2} style={styles.form}>
        <GoogleButton disabled={isBusy} />
        <Divider label="or use your email" />
        {children}
      </Reveal>

      <Reveal index={4} style={styles.other}>
        <AppText color="textMuted" style={styles.centered}>
          {other.question}
        </AppText>
        <Button label={other.label} variant="text" onPress={other.onPress} disabled={isBusy} />
      </Reveal>
    </Screen>
  );
}

function Divider({ label }: { label: string }) {
  const { border } = useColors();
  return (
    <View style={styles.divider}>
      <View style={[styles.line, { backgroundColor: border }]} />
      <AppText variant="caption" color="textMuted">
        {label}
      </AppText>
      <View style={[styles.line, { backgroundColor: border }]} />
    </View>
  );
}

const styles = StyleSheet.create({
  intro: { alignItems: 'center', gap: Spacing.xs, paddingTop: HEADER_SPACE },
  logo: { width: LOGO_SIZE, height: LOGO_SIZE, marginBottom: Spacing.sm },
  form: { gap: Spacing.md, marginTop: Spacing.sm },
  divider: { flexDirection: 'row', alignItems: 'center', gap: Spacing.md },
  line: { flex: 1, height: StyleSheet.hairlineWidth, opacity: 0.7 },
  other: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 'auto',
  },
  centered: { textAlign: 'center' },
});
