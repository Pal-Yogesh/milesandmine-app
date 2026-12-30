import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { PressableScale } from '@/components/ui/pressable-scale';
import { Spacing } from '@/constants/theme';

type SectionTitleProps = {
  title: string;
  action?: { label: string; onPress: () => void };
};

export function SectionTitle({ title, action }: SectionTitleProps) {
  return (
    <View style={styles.row}>
      <AppText variant="title" accessibilityRole="header" style={styles.title}>
        {title}
      </AppText>
      {action ? (
        <PressableScale
          accessibilityRole="button"
          accessibilityLabel={`${action.label}: ${title}`}
          onPress={action.onPress}
          style={styles.action}>
          <AppText variant="label" color="accent">
            {action.label}
          </AppText>
        </PressableScale>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { minHeight: 44, flexDirection: 'row', alignItems: 'center', gap: Spacing.md },
  title: { flex: 1 },
  action: { minHeight: 44, justifyContent: 'center' },
});
