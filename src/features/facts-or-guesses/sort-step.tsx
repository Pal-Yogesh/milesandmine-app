import { useState } from 'react';
import { AccessibilityInfo, StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { Button } from '@/components/ui/button';
import { LetterPaper } from '@/components/ui/letter-paper';
import { PaperInput } from '@/components/ui/paper-input';
import { PressableScale } from '@/components/ui/pressable-scale';
import { StepGuide } from '@/components/ui/step-guide';
import { Spacing } from '@/constants/theme';
import { FlyingThought } from '@/features/facts-or-guesses/flying-thought';
import { useSorting } from '@/features/facts-or-guesses/sorting-store';
import { ThoughtBox } from '@/features/facts-or-guesses/thought-box';
import {
  BOXES,
  MAX_THOUGHT_LENGTH,
  MAX_THOUGHTS,
  STARTERS,
  type Box,
} from '@/features/facts-or-guesses/thoughts';
import { useColors } from '@/providers/theme-context';

const BOX_IDS: readonly Box[] = ['fact', 'guess'];

/** Write one thought, then choose its box. The app never says which box is right. */
export function SortStep({ onNext }: { onNext: () => void }) {
  const colors = useColors();
  const { draft, thoughts, setDraft, sortDraft, move, remove } = useSorting();
  const [flying, setFlying] = useState<{ text: string; box: Box; key: number } | null>(null);
  const hasDraft = Boolean(draft.trim());
  const isFull = thoughts.length >= MAX_THOUGHTS;

  const sort = (box: Box) => {
    setFlying((previous) => ({ text: draft.trim(), box, key: (previous?.key ?? 0) + 1 }));
    sortDraft(box);
    AccessibilityInfo.announceForAccessibility(BOXES[box].added);
  };

  return (
    <>
      <StepGuide
        picture="thoughts"
        title="What is on your mind?"
        hint="Write one thought, then tap the box it belongs in."
      />
      <View style={styles.paper}>
        <LetterPaper title={isFull ? 'That is plenty for one page.' : 'One thought at a time'}>
          <PaperInput
            accessibilityLabel="Your thought"
            placeholder="They have not replied for three hours"
            value={draft}
            onChangeText={setDraft}
            maxLength={MAX_THOUGHT_LENGTH}
            editable={!isFull}
            minHeight={64}
          />
        </LetterPaper>
        {flying ? <FlyingThought {...flying} key={flying.key} /> : null}
      </View>
      {hasDraft || thoughts.length > 0 ? null : (
        <View style={styles.starters}>
          {STARTERS.map((starter) => (
            <PressableScale
              key={starter}
              accessibilityRole="button"
              accessibilityLabel={`Start with: ${starter}`}
              onPress={() => setDraft(`${starter} `)}
              style={[styles.starter, { backgroundColor: colors.surface }]}>
              <AppText variant="caption">{starter}…</AppText>
            </PressableScale>
          ))}
        </View>
      )}
      <View style={styles.boxes}>
        {BOX_IDS.map((box) => (
          <ThoughtBox
            key={box}
            box={box}
            thoughts={thoughts.filter((thought) => thought.box === box)}
            canAdd={hasDraft}
            onAdd={() => sort(box)}
            onMove={move}
            onRemove={remove}
          />
        ))}
      </View>
      {hasDraft || thoughts.length > 0 ? (
        <AppText variant="caption" color="textMuted">
          {hasDraft
            ? 'Which box? Go with what feels closest. You can move it later.'
            : 'Add another thought, or tap a note to move or remove it.'}
        </AppText>
      ) : null}
      <Button label="Next" disabled={thoughts.length === 0 || hasDraft} onPress={onNext} />
    </>
  );
}

const styles = StyleSheet.create({
  // Above the boxes, so the flying note passes over them.
  paper: { zIndex: 1 },
  starters: { flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.sm },
  starter: {
    minHeight: 44,
    justifyContent: 'center',
    paddingHorizontal: Spacing.md,
    borderRadius: 22,
  },
  boxes: { flexDirection: 'row', justifyContent: 'space-between' },
});
