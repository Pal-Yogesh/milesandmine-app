import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

import { apiRequest } from '@/lib/api-client';

export type QuietHours = { start: string; end: string };

export type NotificationSettings = {
  messages: boolean;
  careNotes: boolean;
  showPreview: boolean;
  quietHours: QuietHours | null;
  timeZone: string;
};

const settingsKey = ['notification-settings'] as const;

export const registerDevice = (token: string) =>
  apiRequest<null>('/notifications/device', { method: 'PUT', body: { token } });

export const unregisterDevice = (token: string) =>
  apiRequest<null>('/notifications/device', { method: 'DELETE', body: { token } });

export const useNotificationSettings = () =>
  useQuery({
    queryKey: settingsKey,
    queryFn: ({ signal }) =>
      apiRequest<NotificationSettings>('/notifications/settings', { signal }),
  });

export function useUpdateNotificationSettings() {
  const queryClient = useQueryClient();

  return useMutation({
    // Quiet hours follow the phone, also after travelling.
    mutationFn: (changes: Partial<Omit<NotificationSettings, 'timeZone'>>) =>
      apiRequest<NotificationSettings>('/notifications/settings', {
        method: 'PATCH',
        body: { ...changes, timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone },
      }),
    onSuccess: (settings) => queryClient.setQueryData(settingsKey, settings),
  });
}
