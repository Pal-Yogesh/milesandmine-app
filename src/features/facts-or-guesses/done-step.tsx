import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { Button } from '@/components/ui/button';
import { ErrorText } from '@/components/ui/error-text';
import { LetterPaper } from '@/components/ui/letter-paper';
import { PictureTile } from '@/components/ui/picture-tile';
import { Reveal } from '@/components/ui/reveal';
import { StepGuide } from '@/components/ui/step-guide';
import { TileGrid } from '@/components/ui/tile-grid';
import { Fonts, Paper, Pastels, Radius, Spacing } from '@/constants/theme';
import { useSorting } from '@/features/facts-or-guesses/sorting-store';
import { toJournalPage } from '@/features/facts-or-guesses/thoughts';
import { useSession } from '@/features/session/session-provider';
import { createEntry, entriesKey } from '@/features/writing/writing-api';
import { confirm } from '@/lib/confirm';

type DoneStepProps = {
  /** Lets the screen close before the page is cleared. */
  onFinish: (leave: () => void) => void;
};

/** The whole page at a glance, without a score or a verdict. */
export function DoneStep({ onFinish }: DoneStepProps) {
  const router = useRouter();
  const queryClient = useQueryClient();
  const { profile } = useSession();
  const { thoughts, otherView } = useSorting();
  const known = thoughts.filter(({ box }) => box === 'fact').map(({ text }) => text);
  const guessed = thoughts.filter(({ box }) => box === 'guess').map(({ text }) => text);

  const save = useMutation({
    mutationFn: () =>
      createEntry('journal', {
        text: toJournalPage(thoughts, otherView),
        prompt: 'Facts or guesses',
      }),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: entriesKey('journal') });
      onFinish(() =>
        router.replace({ pathname: '/writing/[kind]', params: { kind: 'journal' } }),
      );
    },
  });

  return (
    <>
      <StepGuide
        picture="magnifier"
        title="A clearer view"
        hint="You do not have to solve it now. Seeing it apart is enough."
      />
      <Reveal>
        <LetterPaper title="Only you can see this" isSealed>
          <Section title="What I know" tint="sage" lines={known} />
          <Section title="What I am guessing" tint="lilac" lines={guessed} />
          <Section title="What else could be true" tint="sky" lines={[otherView.trim()]} />
        </LetterPaper>
      </Reveal>
      <ErrorText error={save.error} />
      <Button label="Keep it in my journal" loading={save.isPending} onPress={() => save.mutate()} />
      <Button
        label="Finish without saving"
        variant="outline"
        disabled={save.isPending}
        onPress={() =>
          confirm({
            title: 'Finish without saving?',
            message: 'This page will be cleared.',
            confirmLabel: 'Clear it',
            onConfirm: () => onFinish(() => router.back()),
          })
        }
      />
      <AppText variant="title" accessibilityRole="header" style={styles.next}>
        What would help now?
      </AppText>
      <TileGrid>
        <PictureTile
          picture="breathe"
          label="Breathe"
          value="Slow down for a minute"
          onPress={() => router.push('/breathe')}
        />
        {profile?.focus === 'couple' ? (
          <PictureTile
            picture="understand"
            label="Ask kindly"
            value="Find words with Understand me"
            onPress={() => router.push('/understand-me')}
          />
        ) : null}
      </TileGrid>
      <AppText variant="caption" color="textMuted">
        A guess can also be right. If something makes you feel unsafe, trust that feeling and talk
        to someone.
      </AppText>
      <Button label="Urgent help" variant="text" onPress={() => router.push('/help')} />
    </>
  );
}

type SectionProps = { title: string; tint: keyof typeof Pastels; lines: string[] };

function Section({ title, tint, lines }: SectionProps) {
  const filled = lines.filter(Boolean);
  if (filled.length === 0) return null;

  return (
    <View style={styles.section}>
      <View style={[styles.tag, { backgroundColor: Pastels[tint] }]}>
        <AppText variant="caption" style={styles.tagText}>
          {title}
        </AppText>
      </View>
      {filled.map((line, index) => (
        <AppText key={index} style={styles.line}>
          {line}
        </AppText>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  section: { alignItems: 'flex-start', gap: Spacing.xs, marginBottom: Spacing.sm },
  tag: { paddingHorizontal: Spacing.sm + 2, paddingVertical: 2, borderRadius: Radius.sm },
  tagText: { fontFamily: Fonts.bodyStrong, color: Paper.ink },
  line: { fontFamily: Fonts.heading, color: Paper.ink },
  next: { marginTop: Spacing.md },
});
