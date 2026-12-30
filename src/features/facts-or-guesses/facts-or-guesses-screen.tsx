import { usePreventRemove } from 'expo-router';
import { useState } from 'react';

import { Screen } from '@/components/ui/screen';
import { StepProgress } from '@/components/ui/step-progress';
import { DoneStep } from '@/features/facts-or-guesses/done-step';
import { OtherViewStep } from '@/features/facts-or-guesses/other-view-step';
import { SortStep } from '@/features/facts-or-guesses/sort-step';
import { useSorting } from '@/features/facts-or-guesses/sorting-store';

const STEPS = ['sort', 'otherView', 'done'] as const;

/** Separates what happened from what the mind added. Private from start to finish. */
export function FactsOrGuessesScreen() {
  const hasGuesses = useSorting(({ thoughts }) => thoughts.some(({ box }) => box === 'guess'));
  const clear = useSorting((state) => state.clear);
  const [step, setStep] = useState<(typeof STEPS)[number]>('sort');
  const [isLeaving, setIsLeaving] = useState(false);

  // Going back returns to the previous step before it leaves the screen.
  const allowLeaving = usePreventRemove(step !== 'sort' && !isLeaving, () =>
    setStep(step === 'done' && hasGuesses ? 'otherView' : 'sort'),
  );

  return (
    // A new screen per step, so each one starts at the top.
    <Screen key={step} hasHeader>
      <StepProgress step={STEPS.indexOf(step)} count={STEPS.length} />
      {step === 'sort' ? (
        <SortStep onNext={() => setStep(hasGuesses ? 'otherView' : 'done')} />
      ) : null}
      {step === 'otherView' ? <OtherViewStep onNext={() => setStep('done')} /> : null}
      {step === 'done' ? (
        <DoneStep
          onFinish={(leave) => {
            setIsLeaving(true);
            allowLeaving();
            leave();
            clear();
          }}
        />
      ) : null}
    </Screen>
  );
}
