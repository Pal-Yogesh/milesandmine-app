import { useRouter } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { Button } from '@/components/ui/button';
import { ErrorText } from '@/components/ui/error-text';
import { Intro } from '@/components/ui/intro';
import { QueryStatus } from '@/components/ui/query-status';
import { Screen } from '@/components/ui/screen';
import { TextField } from '@/components/ui/text-field';
import { Radius, Spacing } from '@/constants/theme';
import { DEFAULT_THEME, THEMES } from '@/constants/themes';
import { MomentCard } from '@/features/home/moment-card';
import { usePairing } from '@/features/pairing/use-pairing';
import { useUpdateSpace, type Space } from '@/features/space/space-api';
import { ThemeOption } from '@/features/space/theme-option';
import { ThemeContext, useColors } from '@/providers/theme-context';

const MAX_NAME_LENGTH = 30;

export function SpaceScreen() {
  const pairing = usePairing();

  return (
    <Screen hasHeader>
      <Intro title="Name and colours">You both see the same name and colours. Either of you can change them.</Intro>
      {pairing.data?.status === 'paired' ? (
        <SpaceForm space={pairing.data.space} partnerName={pairing.data.partnerName} />
      ) : null}
      {pairing.data && pairing.data.status !== 'paired' ? (
        <AppText color="textMuted">Connect with your partner first.</AppText>
      ) : null}
      {pairing.data ? null : <QueryStatus query={pairing} />}
    </Screen>
  );
}

function SpaceForm({ space, partnerName }: { space: Space; partnerName: string }) {
  const router = useRouter();
  const update = useUpdateSpace();
  const [name, setName] = useState(space.name ?? '');
  const [themeId, setThemeId] = useState(space.theme in THEMES ? space.theme : DEFAULT_THEME);

  const trimmedName = name.trim();

  function save() {
    update.mutate(
      { name: trimmedName || null, theme: themeId },
      { onSuccess: () => router.back() },
    );
  }

  return (
    <>
      <ThemeContext value={THEMES[themeId]}>
        <Preview title={trimmedName || `You and ${partnerName}`} />
      </ThemeContext>

      <TextField
        label="Name (optional)"
        placeholder="Our quiet corner"
        value={name}
        onChangeText={setName}
        maxLength={MAX_NAME_LENGTH}
      />

      <AppText variant="label">Colours</AppText>
      <View accessibilityRole="radiogroup" accessibilityLabel="Colours" style={styles.options}>
        {Object.values(THEMES).map((theme) => (
          <ThemeOption
            key={theme.id}
            theme={theme}
            isSelected={theme.id === themeId}
            onPress={() => setThemeId(theme.id)}
          />
        ))}
      </View>

      <ErrorText error={update.error} />
      <Button label="Save for both of us" onPress={save} loading={update.isPending} />
    </>
  );
}

function Preview({ title }: { title: string }) {
  const colors = useColors();
  return (
    <View
      accessible
      accessibilityLabel={`Preview of ${title}`}
      style={[styles.preview, { backgroundColor: colors.background, borderColor: colors.border }]}>
      <AppText variant="title">{title}</AppText>
      <MomentCard label="Today’s question" title="What made you smile today?" />
    </View>
  );
}

const styles = StyleSheet.create({
  preview: { gap: Spacing.md, padding: Spacing.md, borderRadius: Radius.lg, borderWidth: 1 },
  options: { gap: Spacing.sm },
});
