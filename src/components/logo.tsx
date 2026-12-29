import { Image, StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { Spacing } from '@/constants/theme';

const MARK_SIZE = 152;

/** Brand lockup. The name is live text, so it stays sharp and screen readers can read it. */
export function Logo() {
  return (
    <View style={styles.container}>
      <Image
        source={require('@/assets/images/logo-mark.png')}
        style={styles.mark}
        accessible={false}
      />
      <AppText variant="wordmark" color="accent">
        Miles & Mine
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { alignItems: 'center', gap: Spacing.sm },
  mark: { width: MARK_SIZE, height: MARK_SIZE },
});
