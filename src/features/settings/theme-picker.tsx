import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { Card } from '@/components/ui/card';
import { ErrorText } from '@/components/ui/error-text';
import { Icon } from '@/components/ui/icon';
import { PressableScale } from '@/components/ui/pressable-scale';
import { Radius, Spacing } from '@/constants/theme';
import { THEMES } from '@/constants/themes';
import { useUpdateSpace, type Space } from '@/features/space/space-api';
import { useTheme } from '@/providers/theme-context';

/** Changes the colours of the app with one tap, for both people. */
export function ThemePicker({ space }: { space: Space }) {
  const { id: currentId, colors } = useTheme();
  const update = useUpdateSpace();
  const selectedId = update.isPending ? update.variables.theme : currentId;

  return (
    <Card style={styles.card}>
      <View>
        <AppText variant="label">Your colours</AppText>
        <AppText variant="caption" color="textMuted">
          Changes the app for both of you
        </AppText>
      </View>
      <View accessibilityRole="radiogroup" accessibilityLabel="Your colours" style={styles.row}>
        {Object.values(THEMES).map((theme) => {
          const isSelected = theme.id === selectedId;
          return (
            <PressableScale
              key={theme.id}
              accessibilityRole="radio"
              accessibilityLabel={theme.name}
              accessibilityState={{ checked: isSelected }}
              disabled={update.isPending || isSelected}
              onPress={() => update.mutate({ name: space.name, theme: theme.id })}
              style={styles.option}>
              <View
                style={[
                  styles.swatch,
                  { backgroundColor: theme.colors.background },
                  { borderColor: isSelected ? colors.accent : colors.border },
                ]}>
                <View style={[styles.dot, { backgroundColor: theme.colors.hero }]} />
                <View style={[styles.dot, styles.second, { backgroundColor: theme.colors.accent }]} />
                {isSelected ? (
                  <View style={[styles.check, { backgroundColor: colors.accent }]}>
                    <Icon name="check" size={14} color="onAccent" />
                  </View>
                ) : null}
              </View>
              <AppText variant="caption" numberOfLines={1} adjustsFontSizeToFit>
                {theme.name}
              </AppText>
            </PressableScale>
          );
        })}
      </View>
      <ErrorText error={update.error} />
    </Card>
  );
}

const styles = StyleSheet.create({
  card: { gap: Spacing.md, borderRadius: Radius.lg },
  row: { flexDirection: 'row', gap: Spacing.sm + 4 },
  option: { flex: 1, alignItems: 'center', gap: Spacing.sm },
  swatch: {
    width: '100%',
    height: 64,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: Radius.md,
    borderWidth: 2,
  },
  dot: { width: 28, height: 28, borderRadius: 14 },
  second: { marginLeft: -8 },
  check: {
    position: 'absolute',
    top: -8,
    right: -8,
    width: 24,
    height: 24,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
