import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import Animated, { ZoomIn } from 'react-native-reanimated';

import { AppText } from '@/components/ui/app-text';
import { Picture } from '@/components/ui/picture';
import { PressableScale } from '@/components/ui/pressable-scale';
import { Fonts, Motion, Paper, PastelInk, Pastels, Radius, Spacing } from '@/constants/theme';
import { BOXES, type Box, type Thought } from '@/features/facts-or-guesses/thoughts';

type ThoughtBoxProps = {
  box: Box;
  thoughts: Thought[];
  /** False while there is nothing on the paper to put in. */
  canAdd: boolean;
  onAdd: () => void;
  onMove: (id: string) => void;
  onRemove: (id: string) => void;
};

/** One of the two boxes. Its top takes the thought from the paper, and its notes can be moved. */
export function ThoughtBox({ box, thoughts, canAdd, onAdd, onMove, onRemove }: ThoughtBoxProps) {
  const { title, hint, picture, tint } = BOXES[box];
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <View style={[styles.box, { backgroundColor: Pastels[tint] }]}>
      <PressableScale
        accessibilityRole="button"
        accessibilityLabel={`${title}. ${hint}`}
        accessibilityHint="Puts the thought on the paper into this box"
        accessibilityState={{ disabled: !canAdd }}
        disabled={!canAdd}
        onPress={onAdd}
        style={[styles.top, canAdd && styles.ready]}>
        <Picture name={picture} size={64} />
        <AppText variant="label" style={styles.ink}>
          {title}
        </AppText>
        <AppText variant="caption" style={styles.hint}>
          {hint}
        </AppText>
      </PressableScale>
      {thoughts.map(({ id, text }) => {
        const isOpen = id === openId;
        return (
          <Animated.View key={id} entering={ZoomIn.duration(Motion.enter)} style={styles.note}>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={text}
              accessibilityHint="Shows how to move or remove it"
              accessibilityState={{ expanded: isOpen }}
              onPress={() => setOpenId(isOpen ? null : id)}
              style={styles.noteText}>
              <AppText variant="caption" style={styles.words}>
                {text}
              </AppText>
            </Pressable>
            {isOpen ? (
              <View style={styles.actions}>
                <NoteAction label="Move" onPress={() => onMove(id)} />
                <NoteAction label="Remove" onPress={() => onRemove(id)} />
              </View>
            ) : null}
          </Animated.View>
        );
      })}
    </View>
  );
}

function NoteAction({ label, onPress }: { label: string; onPress: () => void }) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      onPress={onPress}
      style={styles.action}>
      <AppText variant="caption" style={styles.actionText}>
        {label}
      </AppText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  box: { width: '48.5%', gap: Spacing.sm, padding: Spacing.sm, borderRadius: Radius.lg },
  top: {
    alignItems: 'center',
    padding: Spacing.sm,
    borderRadius: Radius.md,
    borderWidth: 2,
    borderStyle: 'dashed',
    borderColor: 'transparent',
  },
  ready: { borderColor: PastelInk },
  ink: { color: PastelInk },
  hint: { color: PastelInk, textAlign: 'center' },
  note: { borderRadius: Radius.sm, backgroundColor: Paper.background },
  noteText: { minHeight: 44, justifyContent: 'center', padding: Spacing.sm },
  words: { fontFamily: Fonts.heading, color: Paper.ink },
  actions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    borderTopWidth: 1,
    borderColor: Paper.line,
  },
  action: {
    flexGrow: 1,
    minHeight: 44,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: Spacing.sm,
  },
  actionText: { fontFamily: Fonts.bodyStrong, color: Paper.ink },
});
