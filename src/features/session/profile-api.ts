import { useOnboardingStore } from '@/features/onboarding/onboarding-store';
import { ApiError, apiRequest } from '@/lib/api-client';

export type Profile = {
  id: string;
  isAdult: true;
  adultConfirmedAt: string;
};

export const profileKey = (userId: string | null) => ['profile', userId] as const;

export function createProfile(dateOfBirth: string) {
  return apiRequest<Profile>('/users/me', { method: 'PUT', body: { dateOfBirth } });
}

async function fetchProfile(signal: AbortSignal): Promise<Profile | null> {
  try {
    return await apiRequest<Profile>('/users/me', { signal });
  } catch (error) {
    if (error instanceof ApiError && error.code === 'PROFILE_NOT_FOUND') return null;
    throw error;
  }
}

/**
 * Loads the profile. After a sign-up there is none yet, so it is created from
 * the date given in the age check. Null means the person still has to give one.
 */
export async function loadProfile(signal: AbortSignal): Promise<Profile | null> {
  const profile = await fetchProfile(signal);
  const { dateOfBirth, setDateOfBirth } = useOnboardingStore.getState();
  if (profile || !dateOfBirth) return profile;

  try {
    const created = await createProfile(dateOfBirth);
    setDateOfBirth(null);
    return created;
  } catch (error) {
    if (!(error instanceof ApiError) || error.status >= 500) throw error;
    // The server refused the date, so ask again. Other failures keep it for the retry.
    setDateOfBirth(null);
    return null;
  }
}
