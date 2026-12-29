import { getAccessToken } from '@/lib/auth';

const API_URL = process.env.EXPO_PUBLIC_API_URL;
const TIMEOUT_MS = 15_000;

export class ApiError extends Error {
  constructor(
    readonly status: number,
    readonly code: string,
    message: string,
  ) {
    super(message);
    this.name = 'ApiError';
  }
}

type RequestOptions = {
  method?: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
  body?: unknown;
  /** Pass the signal React Query provides so abandoned requests are cancelled. */
  signal?: AbortSignal;
};

async function buildHeaders(hasBody: boolean) {
  const token = await getAccessToken();
  return {
    ...(token && { Authorization: `Bearer ${token}` }),
    ...(hasBody && { 'Content-Type': 'application/json' }),
  };
}

/** Calls the backend as the signed-in user and unwraps its `{ data }` / `{ error }` envelope. */
export async function apiRequest<T>(path: string, options: RequestOptions = {}): Promise<T> {
  if (!API_URL) {
    throw new Error('EXPO_PUBLIC_API_URL is not set. Copy .env.example to .env.');
  }

  const { method = 'GET', body, signal } = options;
  const controller = new AbortController();
  const abort = () => controller.abort();
  const timer = setTimeout(abort, TIMEOUT_MS);
  if (signal?.aborted) abort();
  signal?.addEventListener('abort', abort);

  try {
    const response = await fetch(`${API_URL}${path}`, {
      method,
      headers: await buildHeaders(body !== undefined),
      body: body === undefined ? undefined : JSON.stringify(body),
      signal: controller.signal,
    });

    // Proxies can answer with HTML or an empty body, so a parse failure is not fatal here.
    const payload = await response.json().catch(() => null);

    if (!response.ok) {
      throw new ApiError(
        response.status,
        payload?.error?.code ?? 'UNKNOWN',
        payload?.error?.message ?? 'Something went wrong. Please try again.',
      );
    }

    return payload?.data as T;
  } finally {
    clearTimeout(timer);
    signal?.removeEventListener('abort', abort);
  }
}
