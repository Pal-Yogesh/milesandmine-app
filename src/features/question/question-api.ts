import { useQuery } from '@tanstack/react-query';

import { apiRequest } from '@/lib/api-client';
import { useRefetchOnFocus } from '@/lib/use-refetch-on-focus';

/** `text` is null when the person chose to skip. */
type Answer = { text: string | null };

export type DailyQuestion = {
  date: string;
  question: string;
  partnerName: string;
  myAnswer: Answer | null;
  /** Null until both have answered or skipped. */
  partnerAnswer: Answer | null;
};

export const questionKey = ['couple', 'question'] as const;

const WAITING_POLL_MS = 15_000;

export const answerQuestion = (input: { date: string; text: string | null }) =>
  apiRequest<DailyQuestion>('/couple/question', { method: 'PUT', body: input });

export function useDailyQuestion() {
  const question = useQuery({
    queryKey: questionKey,
    queryFn: ({ signal }) => apiRequest<DailyQuestion>('/couple/question', { signal }),
    refetchInterval: ({ state: { data } }) =>
      data?.myAnswer && !data.partnerAnswer ? WAITING_POLL_MS : false,
  });
  useRefetchOnFocus(question.refetch);
  return question;
}
