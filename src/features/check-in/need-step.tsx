import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { Button } from '@/components/ui/button';
import { ErrorText } from '@/components/ui/error-text';
import { Icon } from '@/components/ui/icon';
import { Intro } from '@/components/ui/intro';
import { PressableScale } from '@/components/ui/pressable-scale';
import { TextField } from '@/components/ui/text-field';
import { Spacing } from '@/constants/theme';
import { NEEDS, type Need } from '@/features/check-in/check-in-api';
import { NEED_ICONS } from '@/features/check-in/need-icons';
import { useColors } from '@/providers/theme-context';

type NeedStepProps = {
  value: Need | null;
  onChange: (need: Need) => void;
  note: string;
  onChangeNote: (note: string) => void;
  onSave: () => void;
  isSaving: boolean;
  error: unknown;
};

export function NeedStep({
  value,
  onChange,
  note,
  onChangeNote,
  onSave,
  isSaving,
  error,
}: NeedStepProps) {
  const colors = useColors();

  return (
    <>
      <Intro title="What might help?" />
      <View accessibilityRole="radiogroup" accessibilityLabel="What might help" style={styles.needs}>
        {NEEDS.map((need) => {
          const isSelected = need.value === value;
          return (
            <PressableScale
              key={need.value}
              accessibilityRole="radio"
              accessibilityLabel={need.label}
              accessibilityState={{ checked: isSelected }}
              onPress={() => onChange(need.value)}
              style={[styles.need, { backgroundColor: isSelected ? colors.accent : colors.surface }]}>
              <Icon
                name={NEED_ICONS[need.value]}
                size={20}
                color={isSelected ? 'onAccent' : 'accent'}
              />
              <AppText color={isSelected ? 'onAccent' : 'text'}>{need.label}</AppText>
            </PressableScale>
          );
        })}
      </View>
      <TextField
        label="Anything to add? (optional)"
        value={note}
        onChangeText={onChangeNote}
        maxLength={1000}
        multiline
      />
      <ErrorText error={error} />
      <Button label="Save" disabled={!value} loading={isSaving} onPress={onSave} />
    </>
  );
}

const styles = StyleSheet.create({
  needs: { flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.sm, marginBottom: Spacing.sm },
  need: {
    minHeight: 48,
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    paddingHorizontal: Spacing.md,
    borderRadius: 24,
  },
});
