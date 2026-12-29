import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { Button } from '@/components/ui/button';
import { ErrorText } from '@/components/ui/error-text';
import { Intro } from '@/components/ui/intro';
import { Spacing } from '@/constants/theme';
import { FocusCard } from '@/features/focus/focus-card';
import { FOCUS_OPTIONS, type Focus } from '@/features/focus/focus-options';
import { profileKey, updateProfile } from '@/features/session/profile-api';
import { useSession } from '@/features/session/session-provider';

type FocusFormProps = {
  submitLabel: string;
  onSaved?: () => void;
};

export function FocusForm({ submitLabel, onSaved }: FocusFormProps) {
  const { userId, profile } = useSession();
  const queryClient = useQueryClient();
  const [selected, setSelected] = useState<Focus | null>(profile?.focus ?? null);

  const save = useMutation({
    mutationFn: (focus: Focus) => updateProfile({ focus }),
    onSuccess: (updated) => {
      queryClient.setQueryData(profileKey(userId), updated);
      onSaved?.();
    },
  });

  return (
    <View style={styles.form}>
      <Intro title="What brings you here?">
        Choose what fits you today. You can change it whenever life does.
      </Intro>

      <View accessibilityRole="radiogroup" style={styles.options}>
        {FOCUS_OPTIONS.map((option) => (
          <FocusCard
            key={option.value}
            focus={option.value}
            title={option.title}
            description={option.description}
            selected={selected === option.value}
            disabled={save.isPending}
            onPress={() => setSelected(option.value)}
          />
        ))}
      </View>

      <View style={styles.actions}>
        <ErrorText error={save.error} />
        <Button
          label={submitLabel}
          disabled={!selected}
          loading={save.isPending}
          onPress={() => {
            if (selected) save.mutate(selected);
          }}
        />
        <AppText variant="caption" color="textMuted" style={styles.note}>
          Your choice is private. We never show it to a partner.
        </AppText>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  form: { flex: 1, gap: Spacing.md },
  options: { gap: Spacing.md },
  actions: { flex: 1, justifyContent: 'flex-end', gap: Spacing.md },
  note: { textAlign: 'center' },
});
