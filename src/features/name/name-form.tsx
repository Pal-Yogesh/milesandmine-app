import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useState } from 'react';

import { Button } from '@/components/ui/button';
import { ErrorText } from '@/components/ui/error-text';
import { Intro } from '@/components/ui/intro';
import { TextField } from '@/components/ui/text-field';
import { profileKey, updateProfile } from '@/features/session/profile-api';
import { useSession } from '@/features/session/session-provider';
import { getSuggestedName } from '@/lib/auth';

const MAX_LENGTH = 40;

type NameFormProps = {
  submitLabel: string;
  onSaved?: () => void;
};

export function NameForm({ submitLabel, onSaved }: NameFormProps) {
  const { userId, profile } = useSession();
  const queryClient = useQueryClient();
  const [name, setName] = useState(
    () => profile?.displayName ?? getSuggestedName().slice(0, MAX_LENGTH),
  );

  const save = useMutation({
    mutationFn: () => updateProfile({ displayName: name.trim() }),
    onSuccess: (updated) => {
      queryClient.setQueryData(profileKey(userId), updated);
      onSaved?.();
    },
  });

  const canSave = name.trim().length > 0;

  return (
    <>
      <Intro title="What should we call you?">
        Use any name you like. If you pair with a partner, this is the name they see.
      </Intro>
      <TextField
        label="Your name"
        value={name}
        onChangeText={setName}
        maxLength={MAX_LENGTH}
        autoCapitalize="words"
        autoComplete="given-name"
        returnKeyType="done"
        onSubmitEditing={() => {
          if (canSave && !save.isPending) save.mutate();
        }}
      />
      <ErrorText error={save.error} />
      <Button
        label={submitLabel}
        disabled={!canSave}
        loading={save.isPending}
        onPress={() => save.mutate()}
      />
    </>
  );
}
