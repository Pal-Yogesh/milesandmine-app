import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { Button } from '@/components/ui/button';
import { ErrorText } from '@/components/ui/error-text';
import { Reveal } from '@/components/ui/reveal';
import { Spacing } from '@/constants/theme';
import { NameTag } from '@/features/name/name-tag';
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
    <View style={styles.form}>
      <Reveal>
        <NameTag
          value={name}
          onChange={setName}
          maxLength={MAX_LENGTH}
          onSubmitEditing={() => {
            if (canSave && !save.isPending) save.mutate();
          }}
        />
      </Reveal>
      <Reveal index={2} style={styles.copy}>
        <AppText variant="display" accessibilityRole="header" style={styles.centered}>
          What should we call you?
        </AppText>
        <AppText color="textMuted" style={styles.centered}>
          Use any name you like. If you pair with a partner, this is the name they see.
        </AppText>
      </Reveal>
      <Reveal index={4} style={styles.copy}>
        <ErrorText error={save.error} />
        <Button
          label={submitLabel}
          disabled={!canSave}
          loading={save.isPending}
          onPress={() => save.mutate()}
        />
      </Reveal>
    </View>
  );
}

const styles = StyleSheet.create({
  form: { gap: Spacing.lg },
  copy: { gap: Spacing.sm },
  centered: { textAlign: 'center' },
});
