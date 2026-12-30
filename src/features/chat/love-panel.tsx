import { Image, ScrollView, StyleSheet, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';

import { AppText } from '@/components/ui/app-text';
import { Picture } from '@/components/ui/picture';
import { PressableScale } from '@/components/ui/pressable-scale';
import { Motion, Spacing } from '@/constants/theme';
import type { Sticker } from '@/features/chat/chat-api';
import { STARTERS } from '@/features/chat/starters';
import { STICKER_IDS, STICKERS } from '@/features/chat/stickers';
import { FeelingFace } from '@/features/check-in/feeling-face';
import { useColors } from '@/providers/theme-context';

type LovePanelProps = {
  /** Sends at once. */
  onSticker: (sticker: Sticker) => void;
  /** Opens a check-in, which can be shared afterwards. */
  onFeeling: () => void;
  /** Opens the steps that help to say something hard. */
  onNote: () => void;
  /** Opens the thank-you card. */
  onThanks: () => void;
  /** Only fills the message box. */
  onStarter: (text: string) => void;
};

/** Stickers to send with one tap, and gentle first lines to change before sending. */
export function LovePanel({ onSticker, onFeeling, onNote, onThanks, onStarter }: LovePanelProps) {
  const colors = useColors();

  return (
    <Animated.View entering={FadeInDown.duration(Motion.enter)} style={styles.panel}>
      <ScrollView
        horizontal
        keyboardShouldPersistTaps="handled"
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.row}>
        <PressableScale
          accessibilityRole="button"
          accessibilityLabel="Share how I feel"
          onPress={onFeeling}
          style={[styles.sticker, { backgroundColor: colors.hero }]}>
          <View style={styles.faces}>
            <FeelingFace feeling="calm" size={44} />
            <View style={styles.secondFace}>
              <FeelingFace feeling="lonely" size={44} />
            </View>
          </View>
          <AppText variant="caption" color="onHero">
            I feel…
          </AppText>
        </PressableScale>
        <PressableScale
          accessibilityRole="button"
          accessibilityLabel="Understand me: find kind words"
          onPress={onNote}
          style={[styles.sticker, { backgroundColor: colors.hero }]}>
          <Picture name="understand" size={72} />
          <AppText variant="caption" color="onHero">
            Say it kindly
          </AppText>
        </PressableScale>
        <PressableScale
          accessibilityRole="button"
          accessibilityLabel="Write a thank-you card"
          onPress={onThanks}
          style={[styles.sticker, { backgroundColor: colors.hero }]}>
          <Picture name="thanks" size={72} />
          <AppText variant="caption" color="onHero">
            Thank you
          </AppText>
        </PressableScale>
        {STICKER_IDS.map((id) => (
          <PressableScale
            key={id}
            accessibilityRole="button"
            accessibilityLabel={`Send sticker: ${STICKERS[id].label}`}
            onPress={() => onSticker(id)}
            style={[styles.sticker, { backgroundColor: colors.surface }]}>
            <Image accessible={false} source={STICKERS[id].image} style={styles.picture} />
            <AppText variant="caption">{STICKERS[id].label}</AppText>
          </PressableScale>
        ))}
      </ScrollView>
      <View>
        <ScrollView
          horizontal
          keyboardShouldPersistTaps="handled"
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.row}>
          {STARTERS.map((starter) => (
            <PressableScale
              key={starter.label}
              accessibilityRole="button"
              accessibilityLabel={starter.label}
              accessibilityHint="Puts a sentence in the message box for you to change"
              onPress={() => onStarter(starter.text)}
              style={[
                styles.starter,
                { borderColor: colors.border, backgroundColor: colors.background },
              ]}>
              <AppText variant="caption">{starter.label}</AppText>
            </PressableScale>
          ))}
        </ScrollView>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  panel: { gap: Spacing.sm },
  row: { gap: Spacing.sm },
  sticker: { alignItems: 'center', padding: Spacing.sm, borderRadius: Spacing.lg - 4 },
  faces: { width: 72, height: 72, flexDirection: 'row', alignItems: 'center' },
  secondFace: { marginLeft: -16 },
  picture: { width: 72, height: 72 },
  starter: {
    minHeight: 44,
    justifyContent: 'center',
    paddingHorizontal: Spacing.md,
    borderRadius: 22,
    borderWidth: 1,
  },
});
