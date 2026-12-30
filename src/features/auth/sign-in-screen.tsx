import { useMutation } from '@tanstack/react-query';
import { useRouter } from 'expo-router';
import { useRef, useState } from 'react';
import { StyleSheet, View, type TextInputInstance } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { Button } from '@/components/ui/button';
import { ErrorText } from '@/components/ui/error-text';
import { PasswordField } from '@/components/ui/password-field';
import { TextField } from '@/components/ui/text-field';
import { Spacing } from '@/constants/theme';
import { AuthPage } from '@/features/auth/auth-page';
import { isEmail } from '@/features/auth/credentials';
import { sendPasswordReset, signInWithEmail } from '@/lib/auth';

/** On success the session changes and the navigator leaves this screen by itself. */
export function SignInScreen() {
  const router = useRouter();
  const passwordRef = useRef<TextInputInstance>(null);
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
    <AuthPage
      title="Welcome back"
      subtitle="Sign in to get back to your space."
      isBusy={signIn.isPending}
      other={{
        question: 'New here?',
        label: 'Create an account',
        onPress: () => router.replace('/age-check'),
      }}>
      <TextField
        label="Email"
        icon="mail"
        value={email}
        onChangeText={(value) => {
          setEmail(value);
          setEmailError(null);
        }}
        keyboardType="email-address"
        autoCapitalize="none"
        autoCorrect={false}
        autoComplete="email"
        returnKeyType="next"
        submitBehavior="submit"
        onSubmitEditing={() => passwordRef.current?.focus()}
        error={emailError}
      />
      <View>
        <PasswordField
          ref={passwordRef}
          label="Password"
          value={password}
          onChangeText={(value) => {
            setPassword(value);
            setPasswordError(null);
          }}
          autoComplete="current-password"
          returnKeyType="go"
          onSubmitEditing={submit}
          error={passwordError}
        />
        <View style={styles.reset}>
          <Button
            label="Forgot password?"
            variant="text"
            onPress={requestReset}
            loading={reset.isPending}
          />
        </View>
      </View>
      <ErrorText error={error} />
      {reset.isSuccess ? (
        <AppText variant="caption" accessibilityLiveRegion="polite">
          If this email has an account, a reset link is on its way.
        </AppText>
      ) : null}
      <Button label="Sign in" onPress={submit} loading={signIn.isPending} />
    </AuthPage>
  );
}

const styles = StyleSheet.create({
  // The button's own padding would push its text away from the edge of the field.
  reset: { alignSelf: 'flex-end', marginRight: -Spacing.md, marginBottom: -Spacing.sm },
});
