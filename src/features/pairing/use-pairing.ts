import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

import { fetchPairing, pairingKey, type PairingState } from '@/features/pairing/pairing-api';
import { useSession } from '@/features/session/session-provider';
import { useRefetchOnFocus } from '@/lib/use-refetch-on-focus';

const POLL_INTERVAL_MS = 4_000;

/** While an invite is open the partner can act at any moment, so keep checking. */
function getPollInterval(state: PairingState | undefined): number | false {
  const isSettled = !state || state.status === 'none' || state.status === 'paired';
  return isSettled ? false : POLL_INTERVAL_MS;
}

export function usePairing() {
  const { userId } = useSession();

  const pairing = useQuery({
    queryKey: pairingKey(userId),
    queryFn: ({ signal }) => fetchPairing(signal),
    enabled: userId !== null,
    refetchInterval: (query) => getPollInterval(query.state.data),
  });

  useRefetchOnFocus(pairing.refetch, userId !== null);

  return pairing;
}

export type Partner = { coupleId: string; partnerName: string };

/** The connected partner, or null for anyone who does not see the shared sections. */
export function usePartner(): Partner | null {
  const { profile } = useSession();
  const { data } = usePairing();
  return profile?.focus === 'couple' && data?.status === 'paired' ? data : null;
}

/** For every action that changes the pair: the server answers with the new state. */
export function usePairingAction<Input = void>(action: (input: Input) => Promise<PairingState>) {
  const { userId } = useSession();
  const queryClient = useQueryClient();
  const queryKey = pairingKey(userId);

  return useMutation({
    mutationFn: action,
    onSuccess: async (state) => {
      // A poll that started earlier must not overwrite the newer answer.
      await queryClient.cancelQueries({ queryKey });
      queryClient.setQueryData(queryKey, state);
      // Nothing from an earlier shared space may show up in the next one.
      queryClient.removeQueries({ queryKey: ['couple'] });
    },
    onError: () => queryClient.invalidateQueries({ queryKey }),
  });
}
