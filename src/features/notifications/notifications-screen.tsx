import { useQuery } from '@tanstack/react-query';
import { Linking, StyleSheet } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { ChoiceGroup } from '@/components/ui/choice-group';
import { ErrorText } from '@/components/ui/error-text';
import { Intro } from '@/components/ui/intro';
import { QueryStatus } from '@/components/ui/query-status';
import { Screen } from '@/components/ui/screen';
import { ToggleRow } from '@/components/ui/toggle-row';
import { Spacing } from '@/constants/theme';
import {
  useNotificationSettings,
  useUpdateNotificationSettings,
  type NotificationSettings,
  type QuietHours,
} from '@/features/notifications/notifications-api';
import { areNotificationsAllowed } from '@/lib/notifications';
import { useRefetchOnFocus } from '@/lib/use-refetch-on-focus';

const toValue = (hours: QuietHours | null) => (hours ? `${hours.start}-${hours.end}` : 'off');

const QUIET_OPTIONS = [
  { value: 'off', label: 'Off' },
  { value: '21:00-06:00', label: '21:00 to 06:00' },
  { value: '22:00-07:00', label: '22:00 to 07:00' },
  { value: '23:00-08:00', label: '23:00 to 08:00' },
] as const;

export function NotificationsScreen() {
  const settings = useNotificationSettings();
  const permission = useQuery({
    queryKey: ['notification-permission'],
    queryFn: areNotificationsAllowed,
    staleTime: 0,
  });
  // The person may come back from the phone's own settings.
  useRefetchOnFocus(permission.refetch);

  return (
    <Screen hasHeader>
      <Intro title="Notifications">You decide what reaches you, and when.</Intro>
      {permission.data === false ? (
        <Card style={styles.notice}>
          <AppText>Notifications are off for Miles & Mine on this phone.</AppText>
          <Button
            label="Open phone settings"
            variant="outline"
            onPress={() => void Linking.openSettings()}
          />
        </Card>
      ) : null}
      {settings.data ? <SettingsForm settings={settings.data} /> : <QueryStatus query={settings} />}
    </Screen>
  );
}

function SettingsForm({ settings }: { settings: NotificationSettings }) {
  const update = useUpdateNotificationSettings();
  // Show the new choice at once, and fall back to the saved one if it fails.
  const shown = update.isPending ? { ...settings, ...update.variables } : settings;

  return (
    <>
      <ToggleRow
        label="New messages"
        description="When your partner writes to you"
        value={shown.messages}
        onChange={(messages) => update.mutate({ messages })}
      />
      <ToggleRow
        label="Care notes"
        description="When your partner tells you what would help"
        value={shown.careNotes}
        onChange={(careNotes) => update.mutate({ careNotes })}
      />
      <ToggleRow
        label="Show the text"
        description="Other people may be able to read it on your lock screen"
        value={shown.showPreview}
        onChange={(showPreview) => update.mutate({ showPreview })}
      />
      <ChoiceGroup
        label="Quiet hours"
        options={QUIET_OPTIONS}
        value={toValue(shown.quietHours) as (typeof QUIET_OPTIONS)[number]['value']}
        onChange={(value) => {
          const [start = '', end = ''] = value.split('-');
          update.mutate({ quietHours: value === 'off' ? null : { start, end } });
        }}
      />
      <AppText variant="caption" color="textMuted">
        Messages and notes still arrive in the app. Your partner is not told about these choices.
      </AppText>
      <ErrorText error={update.error} />
    </>
  );
}

const styles = StyleSheet.create({
  notice: { gap: Spacing.md },
});
