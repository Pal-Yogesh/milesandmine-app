import { useLocalSearchParams, useRouter } from 'expo-router';
import { Pressable, StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { Button } from '@/components/ui/button';
import { Intro } from '@/components/ui/intro';
import { PagedList } from '@/components/ui/paged-list';
import { Colors, Radius, Spacing } from '@/constants/theme';
import { useEntries } from '@/features/writing/writing-api';
import { toWritingKind, WRITING_KINDS } from '@/features/writing/writing-kinds';
import { formatDateTime } from '@/lib/format-date';

export function EntriesScreen() {
  const router = useRouter();
  const kind = toWritingKind(useLocalSearchParams<{ kind: string }>().kind);
  const copy = WRITING_KINDS[kind];
  const entries = useEntries(kind);

  const open = (id: string) =>
    router.push({ pathname: '/writing/[kind]/[id]', params: { kind, id } });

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
        <Pressable
          accessibilityRole="button"
          accessibilityHint="Opens this page"
          onPress={() => open(entry.id)}
          style={({ pressed }) => [styles.card, pressed && styles.pressed]}>
          <AppText variant="caption" color="textMuted">
            {formatDateTime(entry.createdAt)}
          </AppText>
          <AppText numberOfLines={3}>{entry.text}</AppText>
        </Pressable>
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
    borderWidth: 1,
    borderColor: Colors.surface,
    backgroundColor: Colors.surface,
  },
  pressed: { borderColor: Colors.border },
});
