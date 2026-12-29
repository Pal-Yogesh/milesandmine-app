import { Screen } from '@/components/ui/screen';
import { NameForm } from '@/features/name/name-form';

/** First time. Saving updates the session, and the navigator then opens the next step. */
export function ChooseNameScreen() {
  return (
    <Screen>
      <NameForm submitLabel="Continue" />
    </Screen>
  );
}
