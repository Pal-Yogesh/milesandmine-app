import { QueryClientProvider } from '@tanstack/react-query';
import type { PropsWithChildren } from 'react';

import { SessionProvider } from '@/features/session/session-provider';
import { SpaceThemeProvider } from '@/features/space/space-theme-provider';
import { queryClient } from '@/lib/query-client';

/** Every app-wide provider is composed here so the root layout stays about navigation. */
export function AppProviders({ children }: PropsWithChildren) {
  return (
    <QueryClientProvider client={queryClient}>
      <SessionProvider>
        <SpaceThemeProvider>{children}</SpaceThemeProvider>
      </SessionProvider>
    </QueryClientProvider>
  );
}
