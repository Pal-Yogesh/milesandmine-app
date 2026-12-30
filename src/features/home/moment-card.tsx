import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { HeroCard } from '@/components/ui/hero-card';
import { PressableScale } from '@/components/ui/pressable-scale';
import { Spacing } from '@/constants/theme';
import { useColors } from '@/providers/theme-context';

type MomentCardProps = {
  label: string;
  title: string;
  /** What tapping does. */
  action?: string;
  /** Without it the card is only a picture of itself, as in the theme preview. */
  onPress?: () => void;
};

/** One question or idea for today. */
export function MomentCard({ label, title, action, onPress }: MomentCardProps) {
  const colors = useColors();

  const card = (
    <HeroCard>
      <AppText variant="caption" color="heroAccent">
        {label}
      </AppText>
      <AppText variant="title" color="onHero">
        {title}
      </AppText>
      {action ? (
        <View style={[styles.action, { borderColor: colors.heroAccent }]}>
          <AppText variant="label" color="heroAccent">
            {action}
          </AppText>
        </View>
      ) : null}
    </HeroCard>
  );

  if (!onPress) return card;

  return (
    <PressableScale
      accessibilityRole="button"
      accessibilityLabel={[label, title, action].filter(Boolean).join('. ')}
      onPress={onPress}>
      {card}
    </PressableScale>
  );
}

const styles = StyleSheet.create({
  action: {
    alignSelf: 'flex-start',
    marginTop: Spacing.sm,
    paddingVertical: Spacing.sm,
    paddingHorizontal: Spacing.md,
    borderRadius: 22,
    borderWidth: 1,
  },
});
