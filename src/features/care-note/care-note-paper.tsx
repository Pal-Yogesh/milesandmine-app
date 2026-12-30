import type { PropsWithChildren } from 'react';
import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { Picture } from '@/components/ui/picture';
import { Fonts, Paper, Pastels, Radius, Spacing } from '@/constants/theme';
import type { CareNote } from '@/features/care-note/care-note-api';
import { GESTURES } from '@/features/care-note/care-note-options';
import { formatUntil } from '@/lib/format-date';

type CareNotePaperProps = PropsWithChildren<{
  title: string;
  note: Pick<CareNote, 'text' | 'gesture' | 'expiresAt'>;
}>;

/** A taped note. The preview and the partner's Home use this one, so they always match. */
export function CareNotePaper({ title, note, children }: CareNotePaperProps) {
  const gesture = GESTURES.find(({ value }) => value === note.gesture);

  return (
    <View style={styles.container}>
      <View style={styles.paper}>
        <View style={styles.top}>
          <View style={styles.copy}>
            <AppText variant="caption" style={styles.quiet}>
              {title}
            </AppText>
            <AppText variant="title" style={styles.ink}>
              {note.text}
            </AppText>
          </View>
          <Picture name="careNote" size={56} />
        </View>
        {gesture ? (
          <View style={styles.wish}>
            <Picture name={gesture.picture} size={32} />
            <AppText variant="caption" style={styles.wishText}>
              {gesture.wish}
            </AppText>
          </View>
        ) : null}
        <AppText variant="caption" style={styles.quiet}>
          Here until {formatUntil(note.expiresAt)}
        </AppText>
        {children}
      </View>
      <View style={styles.tape} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { paddingTop: 10 },
  paper: {
    gap: Spacing.sm + 4,
    padding: Spacing.md,
    paddingTop: Spacing.lg,
    borderRadius: Radius.md,
    borderWidth: 1,
    borderColor: Paper.line,
    backgroundColor: Paper.background,
  },
  tape: {
    position: 'absolute',
    top: 0,
    alignSelf: 'center',
    width: 84,
    height: 22,
    borderRadius: 3,
    opacity: 0.92,
    backgroundColor: Pastels.rose,
    transform: [{ rotate: '-3deg' }],
  },
  top: { flexDirection: 'row', gap: Spacing.sm },
  copy: { flex: 1, gap: Spacing.xs },
  ink: { color: Paper.ink },
  quiet: { color: Paper.inkMuted },
  wish: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    paddingVertical: Spacing.xs,
    paddingLeft: Spacing.sm,
    paddingRight: Spacing.md,
    borderRadius: 22,
    backgroundColor: Pastels.gold,
  },
  wishText: { fontFamily: Fonts.bodyStrong, color: Paper.ink },
});
