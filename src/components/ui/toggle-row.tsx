import { StyleSheet, Switch, View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { Card } from '@/components/ui/card';
import { Spacing } from '@/constants/theme';
import { useColors } from '@/providers/theme-context';

type ToggleRowProps = {
  label: string;
  description: string;
  value: boolean;
  onChange: (value: boolean) => void;
};

export function ToggleRow({ label, description, value, onChange }: ToggleRowProps) {
  const colors = useColors();

  return (
    <Card style={styles.toggle}>
      <View style={styles.copy}>
        <AppText variant="label">{label}</AppText>
        <AppText variant="caption" color="textMuted">
          {description}
        </AppText>
      </View>
      <Switch
        accessibilityLabel={label}
        accessibilityHint={description}
        value={value}
        onValueChange={onChange}
        thumbColor={value ? colors.accent : colors.textMuted}
        trackColor={{ true: colors.border, false: colors.background }}
      />
    </Card>
  );
}

const styles = StyleSheet.create({
  toggle: { flexDirection: 'row', alignItems: 'center', gap: Spacing.md },
  copy: { flex: 1, gap: 2 },
});
