import { useFocusEffect } from 'expo-router';
import { useCallback } from 'react';

type Refetch = (options: { cancelRefetch: boolean }) => Promise<unknown>;

/**
 * For data the partner can change. Screens below the top one stay mounted, so
 * mounting alone is not enough to notice a change.
 */
export function useRefetchOnFocus(refetch: Refetch, enabled = true) {
  useFocusEffect(
    useCallback(() => {
      if (enabled) void refetch({ cancelRefetch: false });
    }, [refetch, enabled]),
  );
}
