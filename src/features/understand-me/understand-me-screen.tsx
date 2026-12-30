import { usePreventRemove } from 'expo-router';
import { useState } from 'react';

import { Screen } from '@/components/ui/screen';
import { StepProgress } from '@/components/ui/step-progress';
import { useDraft } from '@/features/understand-me/draft-store';
import { PartStep } from '@/features/understand-me/part-step';
import { ReviewStep } from '@/features/understand-me/review-step';
import { PART_IDS } from '@/features/understand-me/sentence';

/** Helps to say something hard without blame: I feel, because, I need, could we. */
export function UnderstandMeScreen() {
  const clear = useDraft((state) => state.clear);
  const [step, setStep] = useState(0);
  const [isLeaving, setIsLeaving] = useState(false);
  const part = PART_IDS[step];

  // Going back returns to the previous part before it leaves the screen.
  const allowLeaving = usePreventRemove(step > 0 && !isLeaving, () => setStep(step - 1));

  return (
    // A new screen per step, so each one starts at the top.
    <Screen key={step} hasHeader>
      <StepProgress step={step} count={PART_IDS.length + 1} />
      {part ? (
        <PartStep
          id={part}
          onSelect={(id) => setStep(PART_IDS.indexOf(id))}
          onNext={() => setStep(step + 1)}
        />
      ) : (
        <ReviewStep
          onFinish={(leave) => {
            setIsLeaving(true);
            allowLeaving();
            leave();
            clear();
          }}
        />
      )}
    </Screen>
  );
}
