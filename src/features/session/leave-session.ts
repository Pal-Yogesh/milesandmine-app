import { unregisterDevice } from '@/features/notifications/notifications-api';
import { signOut } from '@/lib/auth';
import { getPushToken } from '@/lib/notifications';

const UNREGISTER_TIMEOUT_MS = 3000;

async function forgetThisPhone() {
  const token = await getPushToken();
  if (token) await unregisterDevice(token);
}

/** Signs out, first stopping this account's notifications on the phone. Works offline too. */
export async function leaveSession() {
  const timeout = new Promise((resolve) => setTimeout(resolve, UNREGISTER_TIMEOUT_MS));
  await Promise.race([forgetThisPhone().catch(() => undefined), timeout]);
  await signOut();
}
