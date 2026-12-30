import { useState } from 'react';
import { Keyboard, StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { Button } from '@/components/ui/button';
import { Icon } from '@/components/ui/icon';
import { Reveal } from '@/components/ui/reveal';
import { Spacing } from '@/constants/theme';
import { BirthDateField } from '@/features/onboarding/birth-date-field';
import { BirthdayCake } from '@/features/onboarding/birthday-cake';
import { isOldEnough, parseDateOfBirth } from '@/features/onboarding/date-of-birth';
import { formatDay } from '@/lib/format-date';

const COMPLETE_LENGTH = 'DD/MM/YYYY'.length;

type AgeFormProps = {
  onSubmit: (dateOfBirth: string) => void;
  loading?: boolean;
  /** An error from the server, shown when the form itself has none. */
  serverError?: string | null;
};

export function AgeForm({ onSubmit, loading, serverError }: AgeFormProps) {
  const [text, setText] = useState('');
  const [submitError, setSubmitError] = useState<string | null>(null);

  const dateOfBirth = parseDateOfBirth(text);
  const isImpossible = text.length === COMPLETE_LENGTH && !dateOfBirth;
  const error = isImpossible
    ? 'Please check the date. The day comes first, then the month.'
    : (submitError ?? serverError);

  function change(value: string) {
    setText(value);
    setSubmitError(null);
    // The number pad has no key to close it on iOS.
    if (parseDateOfBirth(value)) Keyboard.dismiss();
  }

  function submit() {
    if (!dateOfBirth) {
      setSubmitError('Enter the day, month and year you were born.');
    } else if (!isOldEnough(dateOfBirth)) {
      setSubmitError('Miles & Mine is only for adults aged 18 and over.');
    } else {
      onSubmit(dateOfBirth);
    }
  }

  return (
    <View style={styles.page}>
      <Reveal style={styles.intro}>
        <BirthdayCake isLit={dateOfBirth !== null} />
        <AppText variant="display" accessibilityRole="header" style={styles.centered}>
          When were you born?
        </AppText>
        <AppText color="textMuted" style={styles.centered}>
          Miles & Mine is for adults aged 18 and over.
        </AppText>
      </Reveal>

      <Reveal index={2} style={styles.form}>
        <BirthDateField
          value={text}
          onChange={change}
          onSubmit={submit}
          hasError={Boolean(error)}
        />
        <AppText
          variant={error ? 'caption' : 'label'}
          color={error ? 'danger' : 'accent'}
          accessibilityLiveRegion="polite"
          style={[styles.centered, styles.message]}>
          {error ?? (dateOfBirth ? formatDay(dateOfBirth) : '')}
        </AppText>
        <Button label="Continue" onPress={submit} loading={loading} />
        <View style={styles.privacy}>
          <Icon name="lock" size={16} color="textMuted" />
          <AppText variant="caption" color="textMuted" style={styles.privacyText}>
            We use this once to check your age and do not save it.
          </AppText>
        </View>
      </Reveal>
    </View>
  );
}

const styles = StyleSheet.create({
  page: { gap: Spacing.lg, paddingTop: Spacing.lg },
  intro: { alignItems: 'center', gap: Spacing.xs },
  form: { gap: Spacing.md },
  /** Keeps its place while empty, so the button does not jump. */
  message: { minHeight: 22 },
  privacy: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.sm,
  },
  privacyText: { flexShrink: 1 },
  centered: { textAlign: 'center' },
});
