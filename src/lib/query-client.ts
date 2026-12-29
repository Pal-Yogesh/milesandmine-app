import { focusManager, QueryClient } from '@tanstack/react-query';
import { AppState } from 'react-native';

import { ApiError } from '@/lib/api-client';

const MAX_RETRIES = 2;

// React Query only knows browser tabs. This pauses polling while the app is in the
// background and refreshes stale data when the person comes back.
AppState.addEventListener('change', (state) => focusManager.setFocused(state === 'active'));

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 60_000,
      // A 4xx will fail the same way every time; only retry network and server faults.
      retry: (failureCount, error) => {
        const isClientError = error instanceof ApiError && error.status < 500;
        return !isClientError && failureCount < MAX_RETRIES;
      },
    },
  },
});
