import { useMutation } from '@tanstack/react-query';

import { AppText } from '@/components/ui/app-text';
import { Button } from '@/components/ui/button';
import { signInWithGoogle } from '@/lib/auth';
import { getErrorMessage } from '@/lib/error-message';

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
      {google.error ? (
        <AppText variant="caption" color="danger" accessibilityLiveRegion="polite">
          {getErrorMessage(google.error)}
        </AppText>
      ) : null}
    </>
  );
}
