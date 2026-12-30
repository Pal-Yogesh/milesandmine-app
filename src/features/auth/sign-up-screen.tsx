import { useMutation } from '@tanstack/react-query';
import { useRouter } from 'expo-router';
import { useRef, useState } from 'react';
import type { TextInputInstance } from 'react-native';

import { Button } from '@/components/ui/button';
import { ErrorText } from '@/components/ui/error-text';
import { PasswordField } from '@/components/ui/password-field';
import { TextField } from '@/components/ui/text-field';
import { AuthPage } from '@/features/auth/auth-page';
import { isEmail, MIN_PASSWORD_LENGTH } from '@/features/auth/credentials';
import { signUpWithEmail } from '@/lib/auth';

/** On success the session changes and the navigator leaves this screen by itself. */
export function SignUpScreen() {
  const router = useRouter();
  const passwordRef = useRef<TextInputInstance>(null);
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
    <AuthPage
      title="Create your account"
      subtitle="One account for your shared space and your quiet one."
      isBusy={signUp.isPending}
      other={{
        question: 'Already have an account?',
        label: 'Sign in',
        onPress: () => router.replace('/sign-in'),
      }}>
      <TextField
        label="Email"
        icon="mail"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
        autoCorrect={false}
        autoComplete="email"
        returnKeyType="next"
        submitBehavior="submit"
        onSubmitEditing={() => passwordRef.current?.focus()}
        error={showErrors && !isEmailValid ? 'Enter a valid email address.' : null}
      />
      <PasswordField
        ref={passwordRef}
        label="Password"
        value={password}
        onChangeText={setPassword}
        autoComplete="new-password"
        returnKeyType="go"
        onSubmitEditing={submit}
        hint={passwordRule}
        error={showErrors && !isPasswordValid ? passwordRule : null}
      />
      <ErrorText error={signUp.error} />
      <Button label="Create account" onPress={submit} loading={signUp.isPending} />
    </AuthPage>
  );
}
