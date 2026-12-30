import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { ErrorText } from '@/components/ui/error-text';
import { Icon } from '@/components/ui/icon';
import { Reveal } from '@/components/ui/reveal';
import { StepGuide } from '@/components/ui/step-guide';
import { Spacing } from '@/constants/theme';
import { useWithdrawCareNote, type CareNote } from '@/features/care-note/care-note-api';
import { CareNotePaper } from '@/features/care-note/care-note-paper';
import { formatTime } from '@/lib/format-date';

type SharedNoteProps = { note: CareNote; partnerName: string; onReplace: () => void };

/** My note while it lasts: whether it was seen, and a way to take it back. */
export function SharedNote({ note, partnerName, onReplace }: SharedNoteProps) {
  const withdraw = useWithdrawCareNote();

  return (
    <>
      <StepGuide
        picture="care"
        title="Your care note"
        hint={`${partnerName} finds it at the top of their Home page.`}
      />
      <Reveal>
        <CareNotePaper title="Your words" note={note} />
      </Reveal>
      <Card style={styles.status}>
        <Icon name={note.seenAt ? 'check' : 'history'} />
        <View style={styles.copy}>
          <AppText variant="label">
            {note.seenAt ? `${partnerName} has seen it` : 'Not seen yet'}
          </AppText>
          <AppText variant="caption" color="textMuted">
            {note.seenAt
              ? `At ${formatTime(note.seenAt)}`
              : 'You can still take it back before they read it'}
          </AppText>
        </View>
      </Card>
      <ErrorText error={withdraw.error} />
      <Button
        label="Take it down"
        variant="outline"
        loading={withdraw.isPending}
        onPress={() => withdraw.mutate(note.id)}
      />
      <Button
        label="Write a new one"
        variant="text"
        disabled={withdraw.isPending}
        onPress={onReplace}
      />
      <AppText variant="caption" color="textMuted">
        {note.seenAt
          ? 'Taking it down removes it from their Home page. They have already read it.'
          : 'A new note takes the place of this one.'}
      </AppText>
    </>
  );
}

const styles = StyleSheet.create({
  status: { flexDirection: 'row', alignItems: 'center', gap: Spacing.md },
  copy: { flex: 1 },
});
