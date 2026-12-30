import { useInfiniteQuery, useQuery } from '@tanstack/react-query';

import { apiRequest } from '@/lib/api-client';
import { startOfMonth } from '@/features/check-in/calendar';
import { withCursor, type Page } from '@/lib/page';

export const FEELINGS = [
  { value: 'calm', label: 'Calm' },
  { value: 'happy', label: 'Happy' },
  { value: 'grateful', label: 'Grateful' },
  { value: 'hopeful', label: 'Hopeful' },
  { value: 'relieved', label: 'Relieved' },
  { value: 'lonely', label: 'Lonely' },
  { value: 'anxious', label: 'Anxious' },
  { value: 'sad', label: 'Sad' },
  { value: 'angry', label: 'Angry' },
  { value: 'confused', label: 'Confused' },
] as const;

export const INTENSITIES = [
  { value: 1, label: 'A little' },
  { value: 2, label: 'Somewhat' },
  { value: 3, label: 'Quite' },
  { value: 4, label: 'Very' },
  { value: 5, label: 'Extremely' },
] as const;

export const NEEDS = [
  { value: 'listening', label: 'Someone to listen' },
  { value: 'space', label: 'Some space' },
  { value: 'rest', label: 'Rest' },
  { value: 'company', label: 'Company' },
  { value: 'movement', label: 'Fresh air' },
  { value: 'writing', label: 'Writing it out' },
  { value: 'unsure', label: 'Not sure yet' },
] as const;

export type Feeling = (typeof FEELINGS)[number]['value'];
export type Need = (typeof NEEDS)[number]['value'];

export type CheckInInput = {
  feeling: Feeling;
  intensity: number;
  need: Need;
  note: string;
};

export type CheckIn = CheckInInput & { id: string; createdAt: string };

/** "Very lonely", for a sentence or a title. */
export function describeFeeling({ feeling, intensity }: Pick<CheckIn, 'feeling' | 'intensity'>) {
  const name = FEELINGS.find(({ value }) => value === feeling)?.label.toLowerCase() ?? '';
  const strength = INTENSITIES.find(({ value }) => value === intensity)?.label ?? '';
  return `${strength} ${name}`.trim();
}

/** Refreshing this key also refreshes every month and single check-in below it. */
export const checkInsKey = ['check-ins'] as const;
export const checkInKey = (id: string) => [...checkInsKey, 'one', id] as const;

/** Use the same id to try again: the server then does not save it twice. */
export const createCheckIn = (input: CheckInInput & { id: string }) =>
  apiRequest<CheckIn>('/check-ins', { method: 'POST', body: input });

export const deleteCheckIn = (id: string) =>
  apiRequest<null>(`/check-ins/${id}`, { method: 'DELETE' });

export function useCheckIns() {
  return useInfiniteQuery({
    queryKey: checkInsKey,
    queryFn: ({ pageParam, signal }) =>
      apiRequest<Page<CheckIn>>(withCursor('/check-ins', pageParam), { signal }),
    initialPageParam: null as string | null,
    getNextPageParam: (page) => page.nextCursor,
  });
}

export function useCheckIn(id: string) {
  return useQuery({
    queryKey: checkInKey(id),
    queryFn: ({ signal }) => apiRequest<CheckIn>(`/check-ins/${id}`, { signal }),
  });
}

/** Everything from one month in the phone's own time zone, newest first. */
export function useMonthCheckIns(month: Date) {
  const from = month.toISOString();
  const end = startOfMonth(month, 1).toISOString();

  return useQuery({
    queryKey: [...checkInsKey, 'month', from],
    queryFn: async ({ signal }) => {
      const checkIns: CheckIn[] = [];
      let before: string | null = end;
      while (before) {
        const query = new URLSearchParams({ from, before });
        const page: Page<CheckIn> = await apiRequest(`/check-ins?${query}`, { signal });
        checkIns.push(...page.items);
        before = page.nextCursor;
      }
      return checkIns;
    },
  });
}
