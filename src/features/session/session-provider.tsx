import { useQuery, useQueryClient } from '@tanstack/react-query';
import { createContext, use, useEffect, useState, type PropsWithChildren } from 'react';

import { useOutbox } from '@/features/chat/outbox-store';
import { useSorting } from '@/features/facts-or-guesses/sorting-store';
import { useDraft } from '@/features/understand-me/draft-store';
import { loadProfile, profileKey, type Profile } from '@/features/session/profile-api';
import { subscribeToUserId } from '@/lib/auth';

type SessionStatus =
  | 'loading'
  | 'signedOut'
  | 'needsProfile'
  | 'needsName'
  | 'needsFocus'
  | 'ready'
  | 'error';

type Session = {
  status: SessionStatus;
  userId: string | null;
  profile: Profile | null;
  retry: () => void;
};

const SessionContext = createContext<Session | null>(null);

/** Combines the Firebase user and the backend profile into one status for navigation. */
export function SessionProvider({ children }: PropsWithChildren) {
  const queryClient = useQueryClient();
  // Undefined until Firebase has restored the saved session.
  const [userId, setUserId] = useState<string | null | undefined>(undefined);

  useEffect(
    () =>
      subscribeToUserId((nextUserId) => {
        // One person's data must never be visible to the next one on this phone.
        if (nextUserId === null) {
          queryClient.clear();
          useOutbox.getState().clear();
          useDraft.getState().clear();
          useSorting.getState().clear();
        }
        setUserId(nextUserId);
      }),
    [queryClient],
  );

  const profile = useQuery({
    queryKey: profileKey(userId ?? null),
    queryFn: ({ signal }) => loadProfile(signal),
    enabled: Boolean(userId),
  });

  function getStatus(): SessionStatus {
    if (userId === undefined) return 'loading';
    if (userId === null) return 'signedOut';
    if (profile.data) {
      if (!profile.data.displayName) return 'needsName';
      return profile.data.focus ? 'ready' : 'needsFocus';
    }
    if (profile.data === null) return 'needsProfile';
    return profile.isError && !profile.isFetching ? 'error' : 'loading';
  }

  const session: Session = {
    status: getStatus(),
    userId: userId ?? null,
    profile: profile.data ?? null,
    retry: () => void profile.refetch(),
  };

  return <SessionContext value={session}>{children}</SessionContext>;
}

export function useSession(): Session {
  const session = use(SessionContext);
  if (!session) throw new Error('useSession must be used inside SessionProvider.');
  return session;
}
