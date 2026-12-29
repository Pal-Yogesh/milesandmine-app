import { useRouter } from 'expo-router';

import { Intro } from '@/components/ui/intro';
import { NavRow } from '@/components/ui/nav-row';
import { Screen } from '@/components/ui/screen';

export function MySpaceScreen() {
  const router = useRouter();

  return (
    <Screen>
      <Intro title="My Space">Only for you. Nothing here is ever shown to a partner.</Intro>
      <NavRow
        label="Check in with yourself"
        value="Name a feeling and what might help"
        onPress={() => router.push('/check-in')}
      />
      <NavRow
        label="Past check-ins"
        value="Look back at how you have been"
        onPress={() => router.push('/check-ins')}
      />
      <NavRow
        label="Journal"
        value="Write freely"
        onPress={() => router.push({ pathname: '/writing/[kind]', params: { kind: 'journal' } })}
      />
      <NavRow
        label="Unsent letters"
        value="Say it without sending it"
        onPress={() => router.push({ pathname: '/writing/[kind]', params: { kind: 'letters' } })}
      />
      <NavRow
        label="A breathing pause"
        value="Slow down before you decide or reply"
        onPress={() => router.push('/breathe')}
      />
      <NavRow
        label="Urgent help"
        value="Numbers to call when it cannot wait"
        onPress={() => router.push('/help')}
      />
    </Screen>
  );
}
