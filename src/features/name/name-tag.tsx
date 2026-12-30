import { useState } from 'react';
import { StyleSheet, TextInput, View, type TextInputProps } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withSequence,
  withSpring,
  withTiming,
} from 'react-native-reanimated';

import { AppText } from '@/components/ui/app-text';
import { Fonts, Paper, PastelInk, Pastels, Radius, Spacing } from '@/constants/theme';

const FACE_SIZE = 104;
/** How far the tag covers the face, so it seems to hold it. */
const OVERLAP = 22;
const NOD_DEGREES = 5;

/** Long names get smaller letters, so they stay visible as a whole. */
function getFontSize(length: number) {
  if (length <= 12) return 30;
  if (length <= 20) return 23;
  return length <= 30 ? 17 : 14;
}

type NameTagProps = Pick<TextInputProps, 'maxLength' | 'onSubmitEditing'> & {
  value: string;
  onChange: (value: string) => void;
};

/** A name tag to write on. The face behind it nods along while someone types. */
export function NameTag({ value, onChange, ...props }: NameTagProps) {
  const isMotionReduced = useReducedMotion();
  const [isFocused, setIsFocused] = useState(false);
  const tilt = useSharedValue(0);

  const nod = useAnimatedStyle(() => ({ transform: [{ rotate: `${tilt.get()}deg` }] }));

  function change(next: string) {
    onChange(next);
    if (isMotionReduced) return;
    const side = next.length % 2 ? NOD_DEGREES : -NOD_DEGREES;
    tilt.set(withSequence(withTiming(side, { duration: 90 }), withSpring(0, { damping: 7 })));
  }

  return (
    <View style={styles.container}>
      <Animated.Image
        accessible={false}
        source={require('@/assets/images/pictures/face-gold.png')}
        style={[styles.face, nod]}
      />
      <View style={styles.tag}>
        <AppText variant="label" style={styles.greeting}>
          Hello, I’m
        </AppText>
        <View style={[styles.paper, isFocused && styles.focused]}>
          <TextInput
            accessibilityLabel="Your name"
            placeholder="Your name"
            placeholderTextColor={Paper.inkMuted}
            selectionColor={Paper.inkMuted}
            keyboardAppearance="light"
            autoCapitalize="words"
            autoComplete="given-name"
            autoCorrect={false}
            returnKeyType="done"
            value={value}
            onChangeText={change}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            style={[styles.input, { fontSize: getFontSize(value.length) }]}
            {...props}
          />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { alignItems: 'center' },
  face: { width: FACE_SIZE, height: FACE_SIZE, marginBottom: -OVERLAP },
  tag: {
    alignSelf: 'stretch',
    padding: Spacing.xs + 2,
    borderRadius: Radius.lg,
    backgroundColor: Pastels.rose,
  },
  greeting: { color: PastelInk, textAlign: 'center', paddingVertical: Spacing.sm },
  paper: {
    borderRadius: Radius.lg - 6,
    borderWidth: 2,
    borderColor: Paper.background,
    backgroundColor: Paper.background,
  },
  focused: { borderColor: PastelInk },
  input: {
    minHeight: 92,
    paddingHorizontal: Spacing.md,
    fontFamily: Fonts.heading,
    color: Paper.ink,
    textAlign: 'center',
  },
});
