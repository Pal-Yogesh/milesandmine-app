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

/** What there is to do about today's question. */
export function getQuestionStatus(data: DailyQuestion | undefined): string {
  if (data?.partnerAnswer) return 'Read both answers';
  return data?.myAnswer ? `Waiting for ${data.partnerName}` : 'Answer now';
}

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
