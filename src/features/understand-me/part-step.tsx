import { AppText } from '@/components/ui/app-text';
import { Button } from '@/components/ui/button';
import { IdeaCards } from '@/components/ui/idea-cards';
import { StepGuide } from '@/components/ui/step-guide';
import { useDraft } from '@/features/understand-me/draft-store';
import { LetterForm } from '@/features/understand-me/letter-form';
import { isBlank, PART_IDS, PARTS, type PartId } from '@/features/understand-me/sentence';

type PartStepProps = { id: PartId; onSelect: (id: PartId) => void; onNext: () => void };

/** One part of the letter: own words, or a card to start from. Every part can be skipped. */
export function PartStep({ id, onSelect, onNext }: PartStepProps) {
  const { parts, setPart, clear } = useDraft();
  const { lead, hint, picture, ideas, tint } = PARTS[id];
  const isFilled = Boolean(parts[id].trim());
  const isLast = id === PART_IDS.at(-1);
  const hasNothing = isBlank(parts);

  return (
    <>
      <StepGuide picture={picture} title={lead} hint={hint} />
      <LetterForm activeId={id} onSelect={onSelect} />
      <IdeaCards
        key={id}
        ideas={ideas}
        tint={tint}
        lead={lead}
        value={parts[id]}
        onChoose={(idea) => setPart(id, idea)}
      />
      <Button
        label={isLast ? 'Read my letter' : isFilled ? 'Next' : 'Skip'}
        variant={isFilled || isLast ? 'primary' : 'outline'}
        disabled={isLast && hasNothing}
        onPress={onNext}
      />
      {isLast && hasNothing ? (
        <AppText variant="caption" color="textMuted">
          Fill in at least one line first. Tap any line of the letter to go to it.
        </AppText>
      ) : null}
      {hasNothing ? null : <Button label="Start again" variant="text" onPress={clear} />}
    </>
  );
}
