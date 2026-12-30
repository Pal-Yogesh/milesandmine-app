import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { Button } from '@/components/ui/button';
import { IdeaCards } from '@/components/ui/idea-cards';
import { LetterPaper } from '@/components/ui/letter-paper';
import { PaperInput } from '@/components/ui/paper-input';
import { StepGuide } from '@/components/ui/step-guide';
import { Fonts, Paper, Pastels, Radius, Spacing } from '@/constants/theme';
import { useSorting } from '@/features/facts-or-guesses/sorting-store';
import { OTHER_VIEWS } from '@/features/facts-or-guesses/thoughts';

/** Room for another explanation beside the guesses. It can be skipped. */
export function OtherViewStep({ onNext }: { onNext: () => void }) {
  const { thoughts, otherView, setOtherView } = useSorting();
  const guesses = thoughts.filter(({ box }) => box === 'guess');

  return (
    <>
      <StepGuide
        picture="crystalBall"
        title="What else could be true?"
        hint="A guess is one possible story. There may be others."
      />
      <LetterPaper title="You are guessing that">
        {guesses.map(({ id, text }) => (
          <View key={id} style={styles.guess}>
            <AppText style={styles.text}>{text}</AppText>
          </View>
        ))}
        <AppText variant="caption" style={styles.label}>
          It could also be
        </AppText>
        <PaperInput
          accessibilityLabel="What else could be true"
          placeholder="They may be having a long day"
          value={otherView}
          onChangeText={setOtherView}
          maxLength={500}
        />
      </LetterPaper>
      <IdeaCards ideas={OTHER_VIEWS} tint="sky" value={otherView} onChoose={setOtherView} />
      <Button
        label={otherView.trim() ? 'Next' : 'Skip'}
        variant={otherView.trim() ? 'primary' : 'outline'}
        onPress={onNext}
      />
    </>
  );
}

const styles = StyleSheet.create({
  guess: {
    padding: Spacing.sm,
    borderRadius: Radius.sm,
    backgroundColor: Pastels.lilac,
  },
  text: { fontFamily: Fonts.heading, color: Paper.ink },
  label: { color: Paper.inkMuted },
});
