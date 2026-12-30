import type { InfiniteData, UseInfiniteQueryResult } from '@tanstack/react-query';
import type { ReactElement } from 'react';
import { ActivityIndicator, FlatList, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AppText } from '@/components/ui/app-text';
import { QueryStatus } from '@/components/ui/query-status';
import { ContentWidth, Spacing } from '@/constants/theme';
import type { Page } from '@/lib/page';
import { useColors } from '@/providers/theme-context';

type PagedListProps<T> = {
  query: UseInfiniteQueryResult<InfiniteData<Page<T>>>;
  header: ReactElement;
  emptyText: string;
  renderItem: (item: T) => ReactElement;
};

/** Renders only the rows near the screen, and loads older ones when the end is close. */
export function PagedList<T extends { id: string }>({
  query,
  header,
  emptyText,
  renderItem,
}: PagedListProps<T>) {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { hasNextPage, isFetchingNextPage, fetchNextPage } = query;

  return (
    <FlatList
      data={query.data?.pages.flatMap((page) => page.items) ?? []}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => renderItem(item)}
      ListHeaderComponent={header}
      ListEmptyComponent={
        query.data ? <AppText color="textMuted">{emptyText}</AppText> : <QueryStatus query={query} />
      }
      ListFooterComponent={
        isFetchingNextPage ? <ActivityIndicator color={colors.accent} /> : undefined
      }
      onEndReachedThreshold={0.5}
      onEndReached={() => {
        if (hasNextPage && !isFetchingNextPage) void fetchNextPage();
      }}
      contentContainerStyle={[styles.content, { paddingBottom: insets.bottom + Spacing.lg }]}
    />
  );
}

const styles = StyleSheet.create({
  content: {
    width: '100%',
    maxWidth: ContentWidth.narrow,
    alignSelf: 'center',
    paddingTop: Spacing.lg,
    paddingHorizontal: Spacing.lg,
    gap: Spacing.md,
  },
});
