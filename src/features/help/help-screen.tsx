import { useState } from 'react';
import { Linking } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { Intro } from '@/components/ui/intro';
import { NavRow } from '@/components/ui/nav-row';
import { Screen } from '@/components/ui/screen';

/** Indian national numbers. Add other countries before launching there. */
const CONTACTS = [
  { label: 'Emergency: 112', value: 'Police, ambulance and fire', phone: '112' },
  { label: 'Tele-MANAS: 14416', value: 'Free mental health support, day and night', phone: '14416' },
] as const;

export function HelpScreen() {
  const [failedNumber, setFailedNumber] = useState<string | null>(null);

  return (
    <Screen hasHeader>
      <Intro title="Urgent help">
        Miles & Mine is not watched by anyone and cannot call for help. If you or someone else is in
        danger, please contact one of these.
      </Intro>
      {CONTACTS.map(({ label, value, phone }) => (
        <NavRow
          key={phone}
          icon="help"
          label={label}
          value={value}
          onPress={() => {
            Linking.openURL(`tel:${phone}`).catch(() => setFailedNumber(phone));
          }}
        />
      ))}
      {failedNumber ? (
        <AppText color="danger" accessibilityLiveRegion="polite">
          We could not open the dialler. Please dial {failedNumber} yourself.
        </AppText>
      ) : null}
      <AppText color="textMuted">These numbers work in India.</AppText>
    </Screen>
  );
}
