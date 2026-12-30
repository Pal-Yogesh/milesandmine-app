import { useMutation, useQueryClient } from '@tanstack/react-query';

import type { ThemeId } from '@/constants/themes';
import { pairingKey, type PairingState } from '@/features/pairing/pairing-api';
import { useSession } from '@/features/session/session-provider';
import { apiRequest } from '@/lib/api-client';

/** What both partners see. `name` is null until they choose one. */
export type Space = { name: string | null; theme: ThemeId };

const updateSpace = (changes: Space) =>
  apiRequest<Space>('/couple/space', { method: 'PATCH', body: changes });

export function useUpdateSpace() {
  const { userId } = useSession();
  const queryClient = useQueryClient();
  const queryKey = pairingKey(userId);

  return useMutation({
    mutationFn: updateSpace,
    onSuccess: async (space) => {
      // A request that started earlier must not bring the old theme back.
      await queryClient.cancelQueries({ queryKey });
      queryClient.setQueryData<PairingState>(queryKey, (state) =>
        state?.status === 'paired' ? { ...state, space } : state,
      );
    },
    // The partner may have just left.
    onError: () => queryClient.invalidateQueries({ queryKey }),
  });
}
