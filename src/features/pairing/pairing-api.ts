import type { Space } from '@/features/space/space-api';
import { apiRequest } from '@/lib/api-client';

export type PairingState =
  | { status: 'none' }
  | { status: 'inviting'; code: string; expiresAt: string }
  /** Someone used this person's code and waits for their approval. */
  | { status: 'confirming'; code: string; partnerName: string }
  /** This person used a code and waits for the inviter's approval. */
  | { status: 'waiting'; partnerName: string }
  | {
      status: 'paired';
      coupleId: string;
      partnerName: string;
      space: Space;
      /** When the two connected. Missing while an older backend is running. */
      since?: string;
    };

export const pairingKey = (userId: string | null) => ['pairing', userId] as const;

export const fetchPairing = (signal: AbortSignal) =>
  apiRequest<PairingState>('/pairing', { signal });

export const createInvite = () => apiRequest<PairingState>('/pairing/invite', { method: 'POST' });

/** Cancels, declines or withdraws the current invite, depending on who calls it. */
export const cancelInvite = () => apiRequest<PairingState>('/pairing/invite', { method: 'DELETE' });

export const previewInvite = (code: string) =>
  apiRequest<{ inviterName: string }>('/pairing/invite/preview', {
    method: 'POST',
    body: { code },
  });

export const joinInvite = (code: string) =>
  apiRequest<PairingState>('/pairing/invite/join', { method: 'POST', body: { code } });

export const confirmInvite = (code: string) =>
  apiRequest<PairingState>('/pairing/invite/confirm', { method: 'POST', body: { code } });

export const leavePair = () => apiRequest<PairingState>('/pairing', { method: 'DELETE' });
