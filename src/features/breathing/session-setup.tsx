import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { Button } from '@/components/ui/button';
import { Icon } from '@/components/ui/icon';
import { PressableScale } from '@/components/ui/pressable-scale';
import { Segmented } from '@/components/ui/segmented';
import { PastelInk, Pastels, Radius, Spacing } from '@/constants/theme';
import { LENGTHS, RHYTHMS, type RhythmId } from '@/features/breathing/rhythms';
import { useColors } from '@/providers/theme-context';

type SessionSetupProps = {
  rhythmId: RhythmId;
  onChangeRhythm: (id: RhythmId) => void;
  minutes: number;
  onChangeMinutes: (minutes: number) => void;
  onStart: () => void;
};

/** How to breathe and for how long. The defaults are fine, so Start works straight away. */
export function SessionSetup({
  rhythmId,
  onChangeRhythm,
  minutes,
  onChangeMinutes,
  onStart,
}: SessionSetupProps) {
  const colors = useColors();

  return (
    <View style={styles.container}>
      <View accessibilityRole="radiogroup" accessibilityLabel="Rhythm" style={styles.rhythms}>
        {RHYTHMS.map(({ id, name, hint, icon, tint }) => {
          const isSelected = id === rhythmId;
          return (
            <PressableScale
              key={id}
              accessibilityRole="radio"
              accessibilityLabel={`${name}. ${hint}`}
              accessibilityState={{ checked: isSelected }}
              onPress={() => onChangeRhythm(id)}
              style={[
                styles.rhythm,
                {
                  backgroundColor: colors.surface,
                  borderColor: isSelected ? colors.accent : colors.surface,
                },
              ]}>
              <View style={[styles.icon, { backgroundColor: Pastels[tint] }]}>
                <Icon name={icon} size={20} tintColor={PastelInk} />
              </View>
              <AppText variant="label">{name}</AppText>
              <AppText variant="caption" color="textMuted" style={styles.hint}>
                {hint}
              </AppText>
            </PressableScale>
          );
        })}
      </View>
      <Segmented label="Length" options={LENGTHS} value={minutes} onChange={onChangeMinutes} />
      <Button label="Begin" onPress={onStart} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { gap: Spacing.md },
  rhythms: { flexDirection: 'row', gap: Spacing.sm },
  rhythm: {
    flex: 1,
    alignItems: 'center',
    gap: 2,
    paddingVertical: Spacing.sm + 4,
    paddingHorizontal: Spacing.xs,
    borderRadius: Radius.lg,
    borderWidth: 1.5,
  },
  icon: {
    width: 40,
    height: 40,
    marginBottom: Spacing.xs,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 20,
  },
  hint: { textAlign: 'center' },
});
