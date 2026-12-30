import { useQuery } from '@tanstack/react-query';
import * as SystemUI from 'expo-system-ui';
import { useEffect, type PropsWithChildren } from 'react';

import { DEFAULT_THEME, THEMES } from '@/constants/themes';
import { fetchPairing, pairingKey } from '@/features/pairing/pairing-api';
import { SessionLoadingScreen } from '@/features/session/session-screens';
import { useSession } from '@/features/session/session-provider';
import { ThemeContext } from '@/providers/theme-context';

/** Shows the whole app in the theme the couple chose, on both phones. */
export function SpaceThemeProvider({ children }: PropsWithChildren) {
  const { status, userId, profile } = useSession();
  const isCouple = status === 'ready' && profile?.focus === 'couple';

  // Shares its cache with `usePairing`, which keeps it fresh.
  const pairing = useQuery({
    queryKey: pairingKey(userId),
    queryFn: ({ signal }) => fetchPairing(signal),
    enabled: isCouple,
  });

  const space = isCouple && pairing.data?.status === 'paired' ? pairing.data.space : null;
  // An older app version may not know a theme that was added later.
  const theme = THEMES[space?.theme ?? DEFAULT_THEME] ?? THEMES[DEFAULT_THEME];

  useEffect(() => {
    void SystemUI.setBackgroundColorAsync(theme.colors.background);
  }, [theme]);

  // Waiting here avoids a flash of the default colours when the app opens.
  if (isCouple && pairing.isPending) return <SessionLoadingScreen />;

  return <ThemeContext value={theme}>{children}</ThemeContext>;
}
