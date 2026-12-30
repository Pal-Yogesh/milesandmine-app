import { Children, type ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';

import { Reveal } from '@/components/ui/reveal';
import { Spacing } from '@/constants/theme';

/** Tiles in two columns. */
export function TileGrid({ children }: { children: ReactNode }) {
  return (
    <View style={styles.grid}>
      {Children.toArray(children).map((child, index) => (
        <Reveal key={index} index={index} style={styles.item}>
          {child}
        </Reveal>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: Spacing.md,
  },
  item: { width: '48%' },
});
