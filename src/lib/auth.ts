import {
  createUserWithEmailAndPassword,
  getAuth,
  getIdToken,
  GoogleAuthProvider,
  onAuthStateChanged,
  sendPasswordResetEmail,
  signInWithCredential,
  signInWithEmailAndPassword,
  signOut as firebaseSignOut,
} from '@react-native-firebase/auth';
import { GoogleSignin, isSuccessResponse } from '@react-native-google-signin/google-signin';

/** The only file that talks to the Firebase Auth and Google SDKs. */

GoogleSignin.configure({ webClientId: process.env.EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID });

/** Calls back with the user's ID, or null when signed out. Returns the unsubscribe function. */
export function subscribeToUserId(callback: (userId: string | null) => void) {
  return onAuthStateChanged(getAuth(), (user) => callback(user?.uid ?? null));
}

/** Firebase caches the token and refreshes it shortly before it expires. */
export async function getAccessToken(): Promise<string | null> {
  const user = getAuth().currentUser;
  return user ? getIdToken(user) : null;
}

/** The name on the Google account, or an empty string. */
export function getSuggestedName(): string {
  return getAuth().currentUser?.displayName ?? '';
}

export async function signUpWithEmail(email: string, password: string) {
  await createUserWithEmailAndPassword(getAuth(), email, password);
}

export async function signInWithEmail(email: string, password: string) {
  await signInWithEmailAndPassword(getAuth(), email, password);
}

/** Does nothing if the person closes Google's account picker. */
export async function signInWithGoogle() {
  await GoogleSignin.hasPlayServices({ showPlayServicesUpdateDialog: true });
  const response = await GoogleSignin.signIn();
  if (!isSuccessResponse(response)) return;

  const credential = GoogleAuthProvider.credential(response.data.idToken);
  await signInWithCredential(getAuth(), credential);
}

export async function sendPasswordReset(email: string) {
  await sendPasswordResetEmail(getAuth(), email);
}

export async function signOut() {
  // Also clears Google's session, so the next person can pick a different account.
  await GoogleSignin.signOut().catch(() => undefined);
  await firebaseSignOut(getAuth());
}
