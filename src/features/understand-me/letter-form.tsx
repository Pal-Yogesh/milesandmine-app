import { Pressable, StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { LetterPaper } from '@/components/ui/letter-paper';
import { PaperInput } from '@/components/ui/paper-input';
import { Fonts, Paper, Pastels, Radius, Spacing } from '@/constants/theme';
import { useDraft } from '@/features/understand-me/draft-store';
import { MAX_PART_LENGTH, PART_IDS, PARTS, type PartId } from '@/features/understand-me/sentence';

type LetterFormProps = { activeId: PartId; onSelect: (id: PartId) => void };

/** The letter while it is being written: one line per part, and the current one can be typed in. */
export function LetterForm({ activeId, onSelect }: LetterFormProps) {
  const { parts, setPart } = useDraft();

  return (
    <LetterPaper title="Your letter. Only you can see it.">
      {PART_IDS.map((id) => {
        const { lead, placeholder, tint } = PARTS[id];
        const value = parts[id];
        const isActive = id === activeId;
        const leadLabel = (
          <View style={[styles.lead, { backgroundColor: Pastels[tint] }]}>
            <AppText variant="caption" style={styles.leadText}>
              {lead}
            </AppText>
          </View>
        );

        if (isActive) {
          return (
            <View key={id} style={[styles.line, styles.activeLine]}>
              {leadLabel}
              <PaperInput
                accessibilityLabel={lead}
                placeholder={placeholder}
                value={value}
                onChangeText={(text) => setPart(id, text)}
                maxLength={MAX_PART_LENGTH}
                autoCapitalize="none"
              />
            </View>
          );
        }

        return (
          <Pressable
            key={id}
            accessibilityRole="button"
            accessibilityLabel={`Change ${lead} ${value.trim() || 'Empty'}`}
            onPress={() => onSelect(id)}
            style={[styles.line, styles.quietLine]}>
            {leadLabel}
            <AppText numberOfLines={2} style={styles.value}>
              {value.trim()}
            </AppText>
          </Pressable>
        );
      })}
    </LetterPaper>
  );
}

const styles = StyleSheet.create({
  line: {
    paddingBottom: Spacing.sm,
    borderBottomWidth: 1,
    borderColor: Paper.line,
  },
  activeLine: { alignItems: 'flex-start', gap: Spacing.xs, borderColor: Paper.ink },
  quietLine: { minHeight: 44, flexDirection: 'row', alignItems: 'center', gap: Spacing.sm },
  lead: {
    paddingHorizontal: Spacing.sm + 2,
    paddingVertical: 2,
    borderRadius: Radius.sm,
  },
  leadText: { fontFamily: Fonts.bodyStrong, color: Paper.ink },
  value: { flex: 1, fontFamily: Fonts.heading, color: Paper.ink },
});
