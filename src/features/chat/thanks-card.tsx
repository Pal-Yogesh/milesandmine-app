import type { PropsWithChildren } from 'react';
import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { Picture } from '@/components/ui/picture';
import { Fonts, Paper, PastelInk, Pastels, Radius, Spacing } from '@/constants/theme';
import type { Flower } from '@/features/chat/chat-api';

export const FLOWERS: Record<Flower, { label: string; tint: keyof typeof Pastels }> = {
  rose: { label: 'Rose', tint: 'rose' },
  sunflower: { label: 'Sunflower', tint: 'gold' },
  tulip: { label: 'Tulip', tint: 'lilac' },
  daisy: { label: 'Daisy', tint: 'sky' },
};

type ThanksCardProps = PropsWithChildren<{ title: string; flower: Flower }>;

/** A thank-you with a flower. It is written on the same card that arrives in the chat. */
export function ThanksCard({ title, flower, children }: ThanksCardProps) {
  // A newer app may know more flowers than this one.
  const { tint } = FLOWERS[flower] ?? FLOWERS.rose;

  return (
    <View style={[styles.card, { backgroundColor: Pastels[tint] }]}>
      <View style={styles.top}>
        <AppText variant="caption" style={styles.title}>
          {title}
        </AppText>
        <Picture name={flower in FLOWERS ? flower : 'rose'} size={64} />
      </View>
      <View style={styles.paper}>{children}</View>
    </View>
  );
}

export function ThanksBubble({ text, ...props }: { text: string; title: string; flower: Flower }) {
  return (
    <ThanksCard {...props}>
      <AppText style={styles.text}>{text}</AppText>
    </ThanksCard>
  );
}

const styles = StyleSheet.create({
  card: { minWidth: 230, padding: 6, borderRadius: Radius.lg },
  top: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    paddingLeft: Spacing.md - 6,
    paddingRight: Spacing.xs,
  },
  title: { flex: 1, fontFamily: Fonts.bodyStrong, color: PastelInk },
  paper: {
    padding: Spacing.md,
    borderRadius: Radius.lg - 6,
    backgroundColor: Paper.background,
  },
  text: { fontFamily: Fonts.heading, color: Paper.ink },
});
