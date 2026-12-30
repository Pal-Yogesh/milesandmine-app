import { Screen } from '@/components/ui/screen';
import { StepProgress } from '@/components/ui/step-progress';
import { TopGlow } from '@/components/ui/top-glow';
import { NameForm } from '@/features/name/name-form';

/** First time. Saving updates the session, and the navigator then opens the next step. */
export function ChooseNameScreen() {
  return (
    <Screen backdrop={<TopGlow />}>
      <StepProgress step={0} count={2} />
      <NameForm submitLabel="Continue" />
    </Screen>
  );
}
