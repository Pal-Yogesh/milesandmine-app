import { StyleSheet, View } from 'react-native';

import { Button } from '@/components/ui/button';
import { ErrorText } from '@/components/ui/error-text';
import { Skeleton } from '@/components/ui/skeleton';
import { Radius, Spacing } from '@/constants/theme';

type QueryStatusProps = {
  query: { error: unknown; isFetching: boolean; refetch: () => unknown };
  /** How many placeholder cards to show. */
  rows?: number;
};

/** What a screen shows until its data is there: placeholders, or the error and a retry. */
export function QueryStatus({ query, rows = 3 }: QueryStatusProps) {
  if (query.error) {
    return (
      <View style={styles.container}>
        <ErrorText error={query.error} />
        <Button label="Try again" onPress={() => query.refetch()} loading={query.isFetching} />
      </View>
    );
  }

  return (
    <View accessible accessibilityLabel="Loading" style={styles.container}>
      {Array.from({ length: rows }, (_, index) => (
        <Skeleton key={index} height={76} radius={Radius.md} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({ container: { gap: Spacing.md } });
