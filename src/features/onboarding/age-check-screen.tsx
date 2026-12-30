import { useRouter } from 'expo-router';

import { Screen } from '@/components/ui/screen';
import { TopGlow } from '@/components/ui/top-glow';
import { AgeForm } from '@/features/onboarding/age-form';
import { useOnboardingStore } from '@/features/onboarding/onboarding-store';

/** Before sign-up: keeps the date in memory until the account exists. */
export function AgeCheckScreen() {
  const router = useRouter();
  const setDateOfBirth = useOnboardingStore((state) => state.setDateOfBirth);

  return (
    <Screen backdrop={<TopGlow />}>
      <AgeForm
        onSubmit={(dateOfBirth) => {
          setDateOfBirth(dateOfBirth);
          router.push('/sign-up');
        }}
      />
    </Screen>
  );
}
