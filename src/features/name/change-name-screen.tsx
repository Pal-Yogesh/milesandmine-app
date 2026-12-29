import { useRouter } from 'expo-router';

import { Screen } from '@/components/ui/screen';
import { NameForm } from '@/features/name/name-form';

export function ChangeNameScreen() {
  const router = useRouter();

  return (
    <Screen hasHeader>
      <NameForm submitLabel="Save" onSaved={() => router.back()} />
    </Screen>
  );
}
