import { useQuery } from '@tanstack/react-query';

import { apiRequest } from '@/lib/api-client';
import { useRefetchOnFocus } from '@/lib/use-refetch-on-focus';

export type DateInput = { title: string; date: string; repeatsYearly: boolean };
export type ImportantDate = DateInput & { id: string; createdAt: string };

export const datesKey = ['couple', 'dates'] as const;

export const createDate = (input: DateInput) =>
  apiRequest<ImportantDate>('/couple/dates', { method: 'POST', body: input });

export const deleteDate = (id: string) =>
  apiRequest<null>(`/couple/dates/${id}`, { method: 'DELETE' });

export function useDates() {
  const dates = useQuery({
    queryKey: datesKey,
    queryFn: ({ signal }) => apiRequest<ImportantDate[]>('/couple/dates', { signal }),
  });
  useRefetchOnFocus(dates.refetch);
  return dates;
}
