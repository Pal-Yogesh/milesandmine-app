import { AppText } from '@/components/ui/app-text';
import { getErrorMessage } from '@/lib/error-message';

/** Shows a failed request in plain words. Renders nothing when there is no error. */
export function ErrorText({ error }: { error: unknown }) {
  if (!error) return null;

  return (
    <AppText variant="caption" color="danger" accessibilityLiveRegion="polite">
      {getErrorMessage(error)}
    </AppText>
  );
}
