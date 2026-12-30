import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { useColors } from '@/providers/theme-context';

type AvatarProps = {
  name: string;
  size?: number;
  /** The partner's circle has the second colour, so the two are easy to tell apart. */
  isPartner?: boolean;
  /** Colours that stand out on a `HeroCard`. */
  isOnHero?: boolean;
};

/** The first letter of a name in a circle. Decorative: the name is always written nearby. */
export function Avatar({ name, size = 44, isPartner = false, isOnHero = false }: AvatarProps) {
  const colors = useColors();
  const [initial = ''] = name.trim();
  const [background, ink] = isOnHero
    ? ([isPartner ? 'onHero' : 'heroAccent', 'hero'] as const)
    : isPartner
      ? (['hero', 'onHero'] as const)
      : (['accent', 'onAccent'] as const);

  return (
    <View
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
      style={[
        styles.circle,
        { width: size, height: size, borderRadius: size / 2, borderColor: isOnHero ? colors.hero : colors.background },
        { backgroundColor: colors[background] },
      ]}>
      <AppText
        variant="label"
        color={ink}
        style={{ fontSize: size * 0.42, lineHeight: size * 0.56 }}>
        {initial.toUpperCase()}
      </AppText>
    </View>
  );
}

type AvatarPairProps = { name: string; partnerName: string; size?: number; isOnHero?: boolean };

/** Both people, slightly overlapping. */
export function AvatarPair({ name, partnerName, size = 44, isOnHero }: AvatarPairProps) {
  return (
    <View style={styles.pair}>
      <Avatar name={name} size={size} isOnHero={isOnHero} />
      <View style={{ marginLeft: -size * 0.28 }}>
        <Avatar name={partnerName} size={size} isPartner isOnHero={isOnHero} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  circle: { alignItems: 'center', justifyContent: 'center', borderWidth: 2 },
  pair: { flexDirection: 'row' },
});
