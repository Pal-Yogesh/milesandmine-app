import { useMutation } from '@tanstack/react-query';
import { useState } from 'react';

import { AppText } from '@/components/ui/app-text';
import { Button } from '@/components/ui/button';
import { Screen } from '@/components/ui/screen';
import { TextField } from '@/components/ui/text-field';
import { isEmail } from '@/features/auth/credentials';
import { GoogleButton } from '@/features/auth/google-button';
import { sendPasswordReset, signInWithEmail } from '@/lib/auth';
import { getErrorMessage } from '@/lib/error-message';

/** On success the session changes and the navigator leaves this screen by itself. */
export function SignInScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [emailError, setEmailError] = useState<string | null>(null);
  const [passwordError, setPasswordError] = useState<string | null>(null);

  const signIn = useMutation({ mutationFn: () => signInWithEmail(email.trim(), password) });
  const reset = useMutation({ mutationFn: () => sendPasswordReset(email.trim()) });
  const error = signIn.error ?? reset.error;

  function checkEmail() {
    const isValid = isEmail(email);
    setEmailError(isValid ? null : 'Enter a valid email address.');
    return isValid;
  }

  function submit() {
    reset.reset();
    const isEmailValid = checkEmail();
    setPasswordError(password ? null : 'Enter your password.');
    if (isEmailValid && password) signIn.mutate();
  }

  function requestReset() {
    signIn.reset();
    setPasswordError(null);
    if (checkEmail()) reset.mutate();
  }

  return (
    <Screen hasHeader>
      <AppText variant="display" accessibilityRole="header">
        Welcome back
      </AppText>
      <TextField
        label="Email"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
        autoCorrect={false}
        autoComplete="email"
        error={emailError}
      />
      <TextField
        label="Password"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        autoCapitalize="none"
        autoComplete="current-password"
        onSubmitEditing={submit}
        error={passwordError}
      />
      {error ? (
        <AppText variant="caption" color="danger" accessibilityLiveRegion="polite">
          {getErrorMessage(error)}
        </AppText>
      ) : null}
      {reset.isSuccess ? (
        <AppText variant="caption" accessibilityLiveRegion="polite">
          If this email has an account, a reset link is on its way.
        </AppText>
      ) : null}
      <Button label="Sign in" onPress={submit} loading={signIn.isPending} />
      <GoogleButton disabled={signIn.isPending} />
      <Button
        label="Forgot password?"
        variant="text"
        onPress={requestReset}
        loading={reset.isPending}
      />
    </Screen>
  );
}
