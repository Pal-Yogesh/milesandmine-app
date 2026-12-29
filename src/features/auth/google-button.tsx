import { useMutation } from '@tanstack/react-query';

import { Button } from '@/components/ui/button';
import { ErrorText } from '@/components/ui/error-text';
import { signInWithGoogle } from '@/lib/auth';

/** Google uses one flow for new and returning people, so both auth screens share this. */
export function GoogleButton({ disabled }: { disabled?: boolean }) {
  const google = useMutation({ mutationFn: signInWithGoogle });

  return (
    <>
      <Button
        label="Continue with Google"
        variant="outline"
        onPress={() => google.mutate()}
        loading={google.isPending}
        disabled={disabled}
      />
      <ErrorText error={google.error} />
    </>
  );
}
