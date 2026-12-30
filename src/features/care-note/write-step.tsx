import { AppText } from '@/components/ui/app-text';
import { Button } from '@/components/ui/button';
import { IdeaCards } from '@/components/ui/idea-cards';
import { LetterPaper } from '@/components/ui/letter-paper';
import { PaperInput } from '@/components/ui/paper-input';
import { StepGuide } from '@/components/ui/step-guide';
import { MAX_NOTE_LENGTH, NOTE_IDEAS } from '@/features/care-note/care-note-options';

type WriteStepProps = { text: string; onChange: (text: string) => void; onNext: () => void };

export function WriteStep({ text, onChange, onNext }: WriteStepProps) {
  return (
    <>
      <StepGuide
        picture="careNote"
        title="What do you need?"
        hint="A small request is enough. You do not have to say why."
      />
      <LetterPaper title="Your words, or one of the cards below">
        <PaperInput
          accessibilityLabel="Your care note"
          placeholder="Please be gentle with me today."
          value={text}
          onChangeText={onChange}
          maxLength={MAX_NOTE_LENGTH}
          minHeight={72}
        />
      </LetterPaper>
      <IdeaCards ideas={NOTE_IDEAS} tint="rose" value={text} onChoose={onChange} />
      <Button label="Next" disabled={!text.trim()} onPress={onNext} />
      <AppText variant="caption" color="textMuted">
        Nothing is shared yet. You see it first.
      </AppText>
    </>
  );
}
