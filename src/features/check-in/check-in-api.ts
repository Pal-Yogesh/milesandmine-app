import { useInfiniteQuery } from '@tanstack/react-query';

import { apiRequest } from '@/lib/api-client';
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

export const NEEDS = [
  { value: 'listening', label: 'Someone to listen' },
  { value: 'space', label: 'Some space' },
  { value: 'rest', label: 'Rest' },
  { value: 'company', label: 'Company' },
  { value: 'movement', label: 'Fresh air' },
  { value: 'writing', label: 'Writing it out' },
  { value: 'unsure', label: 'Not sure yet' },
] as const;

export type CheckInInput = {
  feeling: (typeof FEELINGS)[number]['value'];
  intensity: number;
  need: (typeof NEEDS)[number]['value'];
  note: string;
};

export type CheckIn = CheckInInput & { id: string; createdAt: string };

export const checkInsKey = ['check-ins'] as const;

export const createCheckIn = (input: CheckInInput) =>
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
