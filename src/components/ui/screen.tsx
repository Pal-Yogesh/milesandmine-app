import type { PropsWithChildren, ReactNode } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AmbientLights } from '@/components/ui/ambient-lights';
import { ContentWidth, Spacing } from '@/constants/theme';

type ScreenProps = PropsWithChildren<{
  /** Set when a native header is shown: it already covers the top inset. */
  hasHeader?: boolean;
  /** `wide` lets overview screens use the space on a tablet. */
  width?: keyof typeof ContentWidth;
  /** Soft moving lights behind the content. For the main screens only. */
  ambient?: boolean;
  /** Decoration behind the content. It fills the whole screen. */
  backdrop?: ReactNode;
}>;

/** Page frame: safe areas, side margins, keyboard handling, and scrolling when content overflows. */
export function Screen({
  hasHeader = false,
  width = 'narrow',
  ambient = false,
  backdrop,
  children,
}: ScreenProps) {
  const insets = useSafeAreaInsets();

  return (
    <View style={styles.fill}>
      {ambient ? <AmbientLights /> : null}
      {backdrop}
      <KeyboardAvoidingView
        style={styles.fill}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={hasHeader ? insets.top + 44 : 0}>
        <ScrollView
          alwaysBounceVertical={false}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={[
            styles.content,
            {
              maxWidth: ContentWidth[width],
              paddingTop: (hasHeader ? 0 : insets.top) + Spacing.lg,
              paddingBottom: insets.bottom + Spacing.lg,
            },
          ]}>
          {children}
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
  content: {
    flexGrow: 1,
    width: '100%',
    alignSelf: 'center',
    paddingHorizontal: Spacing.lg,
    gap: Spacing.md,
  },
});
