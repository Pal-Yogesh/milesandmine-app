import { Screen } from '@/components/ui/screen';
import { StepProgress } from '@/components/ui/step-progress';
import { TopGlow } from '@/components/ui/top-glow';
import { FocusForm } from '@/features/focus/focus-form';
import { useSession } from '@/features/session/session-provider';

/** First time. Saving updates the session, and the navigator then opens the home screen. */
export function ChooseFocusScreen() {
  const { profile } = useSession();

  return (
    <Screen backdrop={<TopGlow />}>
      <StepProgress step={1} count={2} />
      <FocusForm
        greeting={`Nice to meet you, ${profile?.displayName ?? ''}`}
        submitLabel="Continue"
      />
    </Screen>
  );
}
