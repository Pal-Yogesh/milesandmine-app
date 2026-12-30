import { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';

import { AppText } from '@/components/ui/app-text';
import { Icon } from '@/components/ui/icon';
import { PressableScale } from '@/components/ui/pressable-scale';
import { Paper, PastelInk, Radius, Spacing } from '@/constants/theme';
import type { FocusOption } from '@/features/focus/focus-options';
import { useColors } from '@/providers/theme-context';

const PICTURE_SIZE = 96;
const BADGE_SIZE = 26;

type FocusCardProps = {
  option: FocusOption;
  selected: boolean;
  disabled: boolean;
  onPress: () => void;
};

/** One story as a coloured card. Its picture grows a little when it is chosen. */
export function FocusCard({ option, selected, disabled, onPress }: FocusCardProps) {
  const { title, description, picture, tint } = option;
  const colors = useColors();
  const chosen = useSharedValue(selected ? 1 : 0);

  useEffect(() => {
    chosen.set(withSpring(selected ? 1 : 0, { damping: 11, stiffness: 170 }));
  }, [selected, chosen]);

  const grow = useAnimatedStyle(() => ({ transform: [{ scale: 0.92 + chosen.get() * 0.12 }] }));

  return (
    <PressableScale
      accessibilityRole="radio"
      accessibilityState={{ checked: selected, disabled }}
      accessibilityLabel={`${title}. ${description}`}
      disabled={disabled}
      onPress={onPress}
      // The ring keeps its place when it is not shown, so the cards do not move.
      style={[styles.ring, { borderColor: selected ? colors.text : 'transparent' }]}>
      <View style={[styles.card, { backgroundColor: tint }]}>
        <View style={styles.copy}>
          <AppText variant="label" style={styles.ink}>
            {title}
          </AppText>
          <AppText variant="caption" style={styles.ink}>
            {description}
          </AppText>
        </View>
        <Animated.Image accessible={false} source={picture} style={[styles.picture, grow]} />
      </View>
      {selected ? (
        <View style={[styles.badge, { borderColor: colors.text }]}>
          <Icon name="check" size={14} tintColor={Paper.background} />
        </View>
      ) : null}
    </PressableScale>
  );
}

const styles = StyleSheet.create({
  ring: { padding: 3, borderWidth: 2, borderRadius: Radius.lg + 5 },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    minHeight: 116,
    paddingLeft: Spacing.md,
    paddingRight: Spacing.sm,
    paddingVertical: Spacing.sm,
    borderRadius: Radius.lg,
  },
  copy: { flex: 1, gap: Spacing.xs },
  ink: { color: PastelInk },
  picture: { width: PICTURE_SIZE, height: PICTURE_SIZE },
  badge: {
    position: 'absolute',
    // On the corner of the ring, clear of the picture.
    top: -5,
    right: -1,
    width: BADGE_SIZE,
    height: BADGE_SIZE,
    borderRadius: BADGE_SIZE / 2,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    backgroundColor: PastelInk,
  },
});
