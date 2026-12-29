import { useState } from 'react';

import { Button } from '@/components/ui/button';
import { Intro } from '@/components/ui/intro';
import { TextField } from '@/components/ui/text-field';
import { isOldEnough, parseDateOfBirth } from '@/features/onboarding/date-of-birth';
import { formatDateInput } from '@/lib/date-input';

type AgeFormProps = {
  onSubmit: (dateOfBirth: string) => void;
  loading?: boolean;
  /** An error from the server, shown when the form itself has none. */
  serverError?: string | null;
};

export function AgeForm({ onSubmit, loading, serverError }: AgeFormProps) {
  const [text, setText] = useState('');
  const [error, setError] = useState<string | null>(null);

  function submit() {
    const dateOfBirth = parseDateOfBirth(text);

    if (!dateOfBirth) {
      setError('Enter your date of birth as DD/MM/YYYY.');
    } else if (!isOldEnough(dateOfBirth)) {
      setError('Miles & Mine is only for adults aged 18 and over.');
    } else {
      setError(null);
      onSubmit(dateOfBirth);
    }
  }

  return (
    <>
      <Intro title="When were you born?">
        Miles & Mine is for adults only. We use this once to check your age and do not save it.
      </Intro>
      <TextField
        label="Date of birth"
        placeholder="DD/MM/YYYY"
        keyboardType="number-pad"
        autoComplete="birthdate-full"
        value={text}
        onChangeText={(value) => {
          setText(formatDateInput(value));
          setError(null);
        }}
        onSubmitEditing={submit}
        error={error ?? serverError}
      />
      <Button label="Continue" onPress={submit} loading={loading} />
    </>
  );
}
