import { useLocalSearchParams, useRouter } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { Button } from '@/components/ui/button';
import { Intro } from '@/components/ui/intro';
import { PagedList } from '@/components/ui/paged-list';
import { PressableScale } from '@/components/ui/pressable-scale';
import { Radius, Spacing } from '@/constants/theme';
import { useEntries } from '@/features/writing/writing-api';
import { toWritingKind, WRITING_KINDS } from '@/features/writing/writing-kinds';
import { formatDateTime } from '@/lib/format-date';
import { useColors } from '@/providers/theme-context';

export function EntriesScreen() {
  const router = useRouter();
  const kind = toWritingKind(useLocalSearchParams<{ kind: string }>().kind);
  const copy = WRITING_KINDS[kind];
  const entries = useEntries(kind);

  const open = (id: string) =>
    router.push({ pathname: '/writing/[kind]/[id]', params: { kind, id } });

  const colors = useColors();

  return (
    <PagedList
      query={entries}
      header={
        <View style={styles.header}>
          <Intro title={copy.title}>{copy.intro}</Intro>
          <Button label={copy.newLabel} onPress={() => open('new')} />
        </View>
      }
      emptyText={copy.empty}
      renderItem={(entry) => (
        <PressableScale
          accessibilityRole="button"
          accessibilityHint="Opens this page"
          onPress={() => open(entry.id)}
          style={[styles.card, { backgroundColor: colors.surface }]}>
          <AppText variant="caption" color="textMuted">
            {formatDateTime(entry.createdAt)}
          </AppText>
          <AppText numberOfLines={3}>{entry.text}</AppText>
        </PressableScale>
      )}
    />
  );
}

const styles = StyleSheet.create({
  header: { gap: Spacing.sm },
  card: {
    gap: Spacing.xs,
    padding: Spacing.md,
    borderRadius: Radius.md,
  },
});
