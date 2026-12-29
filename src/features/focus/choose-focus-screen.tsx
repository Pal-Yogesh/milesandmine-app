import { Screen } from '@/components/ui/screen';
import { FocusForm } from '@/features/focus/focus-form';

/** First time. Saving updates the session, and the navigator then opens the home screen. */
export function ChooseFocusScreen() {
  return (
    <Screen>
      <FocusForm submitLabel="Continue" />
    </Screen>
  );
}
