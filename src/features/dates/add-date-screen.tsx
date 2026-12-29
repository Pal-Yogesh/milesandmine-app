import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'expo-router';
import { useState } from 'react';

import { Button } from '@/components/ui/button';
import { ChoiceGroup } from '@/components/ui/choice-group';
import { ErrorText } from '@/components/ui/error-text';
import { Intro } from '@/components/ui/intro';
import { Screen } from '@/components/ui/screen';
import { TextField } from '@/components/ui/text-field';
import { createDate, datesKey } from '@/features/dates/dates-api';
import { formatDateInput, parseDateInput } from '@/lib/date-input';

const REPEAT_OPTIONS = [
  { value: 'yearly', label: 'Every year' },
  { value: 'once', label: 'Just once' },
] as const;

export function AddDateScreen() {
  const router = useRouter();
  const queryClient = useQueryClient();
  const [title, setTitle] = useState('');
  const [dateText, setDateText] = useState('');
  const [repeat, setRepeat] = useState<'yearly' | 'once'>('yearly');
  const [showErrors, setShowErrors] = useState(false);

  const save = useMutation({
    mutationFn: createDate,
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: datesKey });
      router.back();
    },
  });

  const date = parseDateInput(dateText);

  function submit() {
    setShowErrors(true);
    if (title.trim() && date) save.mutate({ title, date, repeatsYearly: repeat === 'yearly' });
  }

  return (
    <Screen hasHeader>
      <Intro title="Add a date" />
      <TextField
        label="What is it?"
        placeholder="Our anniversary"
        value={title}
        onChangeText={setTitle}
        maxLength={60}
        error={showErrors && !title.trim() ? 'Add a title.' : null}
      />
      <TextField
        label="Date"
        placeholder="DD/MM/YYYY"
        keyboardType="number-pad"
        value={dateText}
        onChangeText={(text) => setDateText(formatDateInput(text))}
        error={showErrors && !date ? 'Enter a real date as DD/MM/YYYY.' : null}
      />
      <ChoiceGroup label="Repeats" options={REPEAT_OPTIONS} value={repeat} onChange={setRepeat} />
      <ErrorText error={save.error} />
      <Button label="Save date" onPress={submit} loading={save.isPending} />
    </Screen>
  );
}
