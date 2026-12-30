import { Image, StyleSheet, useWindowDimensions, View } from 'react-native';

import { useColors } from '@/providers/theme-context';

const SIZE = 460;

/** Soft light behind the picture at the top of a page. Use it as the backdrop of a `Screen`. */
export function TopGlow() {
  const { glow } = useColors();
  const { width } = useWindowDimensions();
  return (
    <View style={styles.backdrop}>
      <Image
        accessible={false}
        source={require('@/assets/images/welcome/halo.png')}
        style={[styles.halo, { left: (width - SIZE) / 2, tintColor: glow }]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  backdrop: { ...StyleSheet.absoluteFill, overflow: 'hidden', pointerEvents: 'none' },
  halo: { position: 'absolute', top: -150, width: SIZE, height: SIZE, opacity: 0.3 },
});
