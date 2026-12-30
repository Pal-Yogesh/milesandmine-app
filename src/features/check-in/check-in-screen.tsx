import { useMutation, useQueryClient } from '@tanstack/react-query';
import { randomUUID } from 'expo-crypto';
import { useLocalSearchParams, usePreventRemove } from 'expo-router';
import { useState } from 'react';

import { Screen } from '@/components/ui/screen';
import { StepProgress } from '@/components/ui/step-progress';
import {
  checkInKey,
  checkInsKey,
  createCheckIn,
  FEELINGS,
  type Feeling,
  type Need,
} from '@/features/check-in/check-in-api';
import { FeelingStep } from '@/features/check-in/feeling-step';
import { IntensityStep } from '@/features/check-in/intensity-step';
import { NeedStep } from '@/features/check-in/need-step';
import { SavedStep } from '@/features/check-in/saved-step';

const STEP_COUNT = 3;

/** One question at a time. Home can open it with the feeling already chosen. */
export function CheckInScreen() {
  const queryClient = useQueryClient();
  const params = useLocalSearchParams<{ feeling?: string }>();
  const [feeling, setFeeling] = useState<Feeling | null>(
    () => FEELINGS.find(({ value }) => value === params.feeling)?.value ?? null,
  );
  const [firstStep, setFirstStep] = useState(feeling ? 1 : 0);
  const [step, setStep] = useState(firstStep);
  const [intensity, setIntensity] = useState<number | null>(null);
  const [need, setNeed] = useState<Need | null>(null);
  const [note, setNote] = useState('');

  const [id] = useState(() => randomUUID());

  const save = useMutation({
    mutationFn: createCheckIn,
    onSuccess: (checkIn) => {
      queryClient.setQueryData(checkInKey(checkIn.id), checkIn);
      void queryClient.invalidateQueries({ queryKey: checkInsKey });
    },
  });

  // Going back returns to the previous question before it leaves the screen.
  usePreventRemove(step > firstStep && !save.data, () => setStep(step - 1));

  if (save.data) {
    return (
      <Screen hasHeader>
        <SavedStep checkIn={save.data} />
      </Screen>
    );
  }

  return (
    <Screen hasHeader>
      <StepProgress step={step} count={STEP_COUNT} />
      {step === 0 || !feeling ? (
        <FeelingStep
          value={feeling}
          onChange={(next) => {
            setFeeling(next);
            setStep(1);
          }}
        />
      ) : step === 1 ? (
        <IntensityStep
          feeling={feeling}
          value={intensity}
          onChange={setIntensity}
          onNext={() => setStep(2)}
          onChangeFeeling={() => {
            setFirstStep(0);
            setStep(0);
          }}
        />
      ) : (
        <NeedStep
          value={need}
          onChange={setNeed}
          note={note}
          onChangeNote={setNote}
          isSaving={save.isPending}
          error={save.error}
          onSave={() => {
            if (intensity && need) save.mutate({ id, feeling, intensity, need, note });
          }}
        />
      )}
    </Screen>
  );
}
