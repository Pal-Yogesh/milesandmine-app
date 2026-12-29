import { useRouter } from 'expo-router';

import { Screen } from '@/components/ui/screen';
import { FocusForm } from '@/features/focus/focus-form';

export function ChangeFocusScreen() {
  const router = useRouter();

  return (
    <Screen hasHeader>
      <FocusForm submitLabel="Save" onSaved={() => router.back()} />
    </Screen>
  );
}
