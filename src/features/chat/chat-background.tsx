import { Image, StyleSheet, View } from 'react-native';

import { useColors } from '@/providers/theme-context';

/** Faint hearts and paper planes, in the colour of the couple's theme. */
export function ChatBackground() {
  const { glow } = useColors();

  return (
    <View style={styles.stage}>
      <Image
        accessible={false}
        source={require('@/assets/images/chat-pattern.png')}
        resizeMode="repeat"
        style={[styles.pattern, { tintColor: glow }]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  stage: { ...StyleSheet.absoluteFill, overflow: 'hidden', pointerEvents: 'none' },
  pattern: { width: '100%', height: '100%', opacity: 0.1 },
});
