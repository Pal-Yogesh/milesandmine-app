import { Image, StyleSheet, View } from 'react-native';

import { Colors, Radius } from '@/constants/theme';
import type { Focus } from '@/features/focus/focus-options';

/** Decorative. Tells each story with the two planes of the logo: together, alone, or half there. */
export function FocusPicture({ focus }: { focus: Focus }) {
  return (
    <View style={styles.tile}>
      <Image
        source={require('@/assets/images/plane-left.png')}
        style={focus === 'breakup' ? styles.alone : styles.paired}
      />
      {focus === 'breakup' ? null : (
        <Image
          source={require('@/assets/images/plane-right.png')}
          style={[styles.paired, focus === 'one-sided' && styles.faded]}
        />
      )}
    </View>
  );
}

/** Width divided by height of the plane images. */
const PLANE_RATIO = 214 / 188;

const styles = StyleSheet.create({
  tile: {
    width: 68,
    height: 68,
    borderRadius: Radius.md,
    backgroundColor: Colors.logoTile,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  paired: { width: 30, height: 30 / PLANE_RATIO },
  alone: { width: 44, height: 44 / PLANE_RATIO },
  faded: { opacity: 0.25 },
});
