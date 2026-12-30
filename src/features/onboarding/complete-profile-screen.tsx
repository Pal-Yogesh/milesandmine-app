import { useMutation, useQueryClient } from '@tanstack/react-query';

import { Button } from '@/components/ui/button';
import { Screen } from '@/components/ui/screen';
import { TopGlow } from '@/components/ui/top-glow';
import { AgeForm } from '@/features/onboarding/age-form';
import { createProfile, profileKey } from '@/features/session/profile-api';
import { useSession } from '@/features/session/session-provider';
import { signOut } from '@/lib/auth';
import { getErrorMessage } from '@/lib/error-message';

/** For people who are signed in but skipped the age check, such as a first Google sign-in. */
export function CompleteProfileScreen() {
  const { userId } = useSession();
  const queryClient = useQueryClient();

  const create = useMutation({
    mutationFn: createProfile,
    onSuccess: (profile) => queryClient.setQueryData(profileKey(userId), profile),
  });
  const leave = useMutation({ mutationFn: signOut });

  return (
    <Screen backdrop={<TopGlow />}>
      <AgeForm
        onSubmit={(dateOfBirth) => create.mutate(dateOfBirth)}
        loading={create.isPending}
        serverError={create.error && getErrorMessage(create.error)}
      />
      <Button label="Sign out" variant="text" onPress={() => leave.mutate()} loading={leave.isPending} />
    </Screen>
  );
}
