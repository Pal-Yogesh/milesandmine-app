import { useMutation } from '@tanstack/react-query';
import { useState } from 'react';

import { AppText } from '@/components/ui/app-text';
import { Button } from '@/components/ui/button';
import { ErrorText } from '@/components/ui/error-text';
import { Screen } from '@/components/ui/screen';
import { TextField } from '@/components/ui/text-field';
import { isEmail, MIN_PASSWORD_LENGTH } from '@/features/auth/credentials';
import { GoogleButton } from '@/features/auth/google-button';
import { signUpWithEmail } from '@/lib/auth';

/** On success the session changes and the navigator leaves this screen by itself. */
export function SignUpScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showErrors, setShowErrors] = useState(false);

  const signUp = useMutation({ mutationFn: () => signUpWithEmail(email.trim(), password) });

  const isEmailValid = isEmail(email);
  const isPasswordValid = password.length >= MIN_PASSWORD_LENGTH;
  const passwordRule = `Use at least ${MIN_PASSWORD_LENGTH} characters.`;

  function submit() {
    setShowErrors(true);
    if (isEmailValid && isPasswordValid) signUp.mutate();
  }

  return (
    <Screen hasHeader>
      <AppText variant="display" accessibilityRole="header">
        Create your account
      </AppText>
      <TextField
        label="Email"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
        autoCorrect={false}
        autoComplete="email"
        error={showErrors && !isEmailValid ? 'Enter a valid email address.' : null}
      />
      <TextField
        label="Password"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        autoCapitalize="none"
        autoComplete="new-password"
        onSubmitEditing={submit}
        hint={passwordRule}
        error={showErrors && !isPasswordValid ? passwordRule : null}
      />
      <ErrorText error={signUp.error} />
      <Button label="Create account" onPress={submit} loading={signUp.isPending} />
      <GoogleButton disabled={signUp.isPending} />
    </Screen>
  );
}
