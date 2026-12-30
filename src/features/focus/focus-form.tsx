import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { Button } from '@/components/ui/button';
import { ErrorText } from '@/components/ui/error-text';
import { Icon } from '@/components/ui/icon';
import { Intro } from '@/components/ui/intro';
import { Reveal } from '@/components/ui/reveal';
import { Spacing } from '@/constants/theme';
import { FocusCard } from '@/features/focus/focus-card';
import { FOCUS_OPTIONS, type Focus } from '@/features/focus/focus-options';
import { profileKey, updateProfile } from '@/features/session/profile-api';
import { useSession } from '@/features/session/session-provider';

type FocusFormProps = {
  /** A line above the heading, for someone who is new. */
  greeting?: string;
  submitLabel: string;
  onSaved?: () => void;
};

export function FocusForm({ greeting, submitLabel, onSaved }: FocusFormProps) {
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
      <Reveal>
        {greeting ? (
          <AppText variant="label" color="accent" numberOfLines={1}>
            {greeting}
          </AppText>
        ) : null}
        <Intro title="What brings you here?">
          Choose what fits you today. You can change it whenever life does.
        </Intro>
      </Reveal>

      <View accessibilityRole="radiogroup" style={styles.options}>
        {FOCUS_OPTIONS.map((option, index) => (
          <Reveal key={option.value} index={index + 2}>
            <FocusCard
              option={option}
              selected={selected === option.value}
              disabled={save.isPending}
              onPress={() => setSelected(option.value)}
            />
          </Reveal>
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
        <View style={styles.privacy}>
          <Icon name="lock" size={16} color="textMuted" />
          <AppText variant="caption" color="textMuted" style={styles.privacyText}>
            Your choice is private. We never show it to a partner.
          </AppText>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  form: { flex: 1, gap: Spacing.md },
  // The ring around each card already adds space.
  options: { gap: Spacing.xs, marginHorizontal: -5 },
  actions: { flex: 1, justifyContent: 'flex-end', gap: Spacing.md },
  privacy: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.sm,
  },
  privacyText: { flexShrink: 1 },
});
