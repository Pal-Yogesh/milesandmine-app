import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { Icon } from '@/components/ui/icon';
import { Radius, Spacing } from '@/constants/theme';
import type { SharedFeeling } from '@/features/chat/chat-api';
import { getNeedLabel } from '@/features/chat/shared-feeling';
import { describeFeeling } from '@/features/check-in/check-in-api';
import { FeelingFace } from '@/features/check-in/feeling-face';
import { NEED_ICONS } from '@/features/check-in/need-icons';
import { useColors } from '@/providers/theme-context';

type FeelingBubbleProps = { shared: SharedFeeling; title: string };

/** A shared feeling. The preview uses the same card, so it shows exactly what will be sent. */
export function FeelingBubble({ shared, title }: FeelingBubbleProps) {
  const colors = useColors();

  return (
    <View style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.accent }]}>
      <View style={styles.top}>
        <FeelingFace feeling={shared.feeling} size={60} />
        <View style={styles.copy}>
          <AppText variant="caption" color="textMuted">
            {title}
          </AppText>
          <AppText variant="title">{describeFeeling(shared)}</AppText>
        </View>
      </View>
      {shared.note ? <AppText>{shared.note}</AppText> : null}
      {shared.need ? (
        <View style={[styles.need, { backgroundColor: colors.background }]}>
          <Icon name={NEED_ICONS[shared.need]} size={18} />
          <AppText variant="caption" style={styles.needText}>
            Might help: {getNeedLabel(shared.need)?.toLowerCase()}
          </AppText>
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    minWidth: 236,
    gap: Spacing.sm + 4,
    padding: Spacing.md,
    borderRadius: Radius.lg,
    borderWidth: 1,
  },
  top: { flexDirection: 'row', alignItems: 'center', gap: Spacing.sm + 4 },
  copy: { flex: 1 },
  need: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    paddingVertical: Spacing.sm,
    paddingHorizontal: Spacing.sm + 4,
    borderRadius: Radius.md,
  },
  needText: { flex: 1 },
});
