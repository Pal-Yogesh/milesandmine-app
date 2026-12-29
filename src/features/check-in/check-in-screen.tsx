import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'expo-router';
import { useState } from 'react';

import { Button } from '@/components/ui/button';
import { ChoiceGroup } from '@/components/ui/choice-group';
import { ErrorText } from '@/components/ui/error-text';
import { Intro } from '@/components/ui/intro';
import { Screen } from '@/components/ui/screen';
import { TextField } from '@/components/ui/text-field';
import {
  checkInsKey,
  createCheckIn,
  FEELINGS,
  NEEDS,
  type CheckInInput,
} from '@/features/check-in/check-in-api';

const INTENSITIES = [
  { value: 1, label: 'A little' },
  { value: 2, label: 'Somewhat' },
  { value: 3, label: 'Quite' },
  { value: 4, label: 'Very' },
  { value: 5, label: 'Extremely' },
] as const;

export function CheckInScreen() {
  const router = useRouter();
  const queryClient = useQueryClient();
  const [feeling, setFeeling] = useState<CheckInInput['feeling'] | null>(null);
  const [intensity, setIntensity] = useState<number | null>(null);
  const [need, setNeed] = useState<CheckInInput['need'] | null>(null);
  const [note, setNote] = useState('');

  const save = useMutation({
    mutationFn: createCheckIn,
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: checkInsKey });
      router.replace('/check-ins');
    },
  });

  const input = feeling && intensity && need ? { feeling, intensity, need, note } : null;

  return (
    <Screen hasHeader>
      <Intro title="How are you feeling?">There is no wrong answer. This stays private to you.</Intro>
      <ChoiceGroup label="Right now I feel" options={FEELINGS} value={feeling} onChange={setFeeling} />
      <ChoiceGroup label="How strongly?" options={INTENSITIES} value={intensity} onChange={setIntensity} />
      <ChoiceGroup label="What might help?" options={NEEDS} value={need} onChange={setNeed} />
      <TextField
        label="Anything to add? (optional)"
        value={note}
        onChangeText={setNote}
        maxLength={1000}
        multiline
      />
      <ErrorText error={save.error} />
      <Button
        label="Save check-in"
        disabled={!input}
        loading={save.isPending}
        onPress={() => {
          if (input) save.mutate(input);
        }}
      />
    </Screen>
  );
}
