import { ApiError } from '@/lib/api-client';

const AUTH_MESSAGES: Record<string, string> = {
  'auth/email-already-in-use': 'This email already has an account. Sign in instead.',
  'auth/invalid-credential': 'The email or password is not correct.',
  'auth/invalid-email': 'Enter a valid email address.',
  'auth/network-request-failed': 'No connection. Check your internet and try again.',
  'auth/too-many-requests': 'Too many attempts. Wait a few minutes and try again.',
  'auth/user-disabled': 'This account has been turned off.',
  'auth/user-not-found': 'The email or password is not correct.',
  'auth/weak-password': 'Choose a longer password.',
  'auth/wrong-password': 'The email or password is not correct.',
};

/** Turns any thrown value into text that is safe and useful to show. */
export function getErrorMessage(error: unknown): string {
  if (error instanceof ApiError) return error.message;

  const code = error instanceof Error && 'code' in error ? String(error.code) : '';
  return AUTH_MESSAGES[code] ?? 'Something went wrong. Please try again.';
}
