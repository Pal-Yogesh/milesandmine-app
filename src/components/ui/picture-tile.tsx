import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { Picture, type PictureName } from '@/components/ui/picture';
import { PressableScale } from '@/components/ui/pressable-scale';
import { Radius, Spacing } from '@/constants/theme';
import { useColors } from '@/providers/theme-context';

type PictureTileProps = {
  picture: PictureName;
  label: string;
  value: string;
  /** Fills a whole row, with the picture beside the text. */
  isWide?: boolean;
  onPress: () => void;
};

/** A main action with its own picture. Place narrow ones side by side in a `TileGrid`. */
export function PictureTile({ picture, label, value, isWide = false, onPress }: PictureTileProps) {
  const colors = useColors();

  return (
    <PressableScale
      accessibilityRole="button"
      accessibilityLabel={`${label}. ${value}`}
      onPress={onPress}
      style={[styles.tile, isWide && styles.wide, { backgroundColor: colors.surface }]}>
      <Picture name={picture} size={76} />
      <View style={[styles.copy, isWide && styles.wideCopy]}>
        <AppText variant="label" style={!isWide && styles.centered}>
          {label}
        </AppText>
        <AppText variant="caption" color="textMuted" style={!isWide && styles.centered}>
          {value}
        </AppText>
      </View>
    </PressableScale>
  );
}

const styles = StyleSheet.create({
  tile: {
    flexGrow: 1,
    alignItems: 'center',
    gap: Spacing.sm + 4,
    paddingVertical: Spacing.md + 4,
    paddingHorizontal: Spacing.md,
    borderRadius: Radius.lg,
  },
  wide: { flexDirection: 'row', gap: Spacing.md },
  copy: { gap: 2 },
  wideCopy: { flex: 1 },
  centered: { textAlign: 'center' },
});
