import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { Icon } from '@/components/ui/icon';
import { Picture, type PictureName } from '@/components/ui/picture';
import { PressableScale } from '@/components/ui/pressable-scale';
import { Reveal } from '@/components/ui/reveal';
import { Paper, PastelInk, Pastels, Radius, Spacing } from '@/constants/theme';

export type Idea = { text: string; picture: PictureName };

type IdeaCardsProps = {
  ideas: readonly Idea[];
  tint: keyof typeof Pastels;
  /** Read aloud before each idea, when it continues a sentence. */
  lead?: string;
  value: string;
  onChoose: (idea: string) => void;
};

/** Picture cards to start from. Choosing one fills in the text. */
export function IdeaCards({ ideas, tint, lead = '', value, onChoose }: IdeaCardsProps) {
  // Single words fit three in a row, sentences two.
  const width = ideas.length > 4 ? '31.5%' : '48.5%';

  return (
    <View style={styles.grid}>
      {ideas.map(({ text, picture }, index) => {
        const isSelected = text === value;
        return (
          <Reveal key={text} index={index} style={{ width }}>
            <PressableScale
              accessibilityRole="button"
              accessibilityLabel={`${lead} ${text}`.trim()}
              accessibilityState={{ selected: isSelected }}
              onPress={() => onChoose(text)}
              style={[
                styles.card,
                { backgroundColor: Pastels[tint], borderColor: Pastels[tint] },
                isSelected && styles.selected,
              ]}>
              <Picture name={picture} size={52} />
              {isSelected ? (
                <View style={styles.check}>
                  <Icon name="heart" size={14} tintColor={Paper.background} />
                </View>
              ) : null}
              <AppText variant="caption" style={styles.text}>
                {text}
              </AppText>
            </PressableScale>
          </Reveal>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: Spacing.sm + 4,
  },
  card: {
    flexGrow: 1,
    alignItems: 'center',
    gap: Spacing.xs,
    padding: Spacing.sm,
    borderRadius: Radius.md,
    borderWidth: 3,
  },
  selected: { backgroundColor: Paper.background },
  check: {
    position: 'absolute',
    top: 4,
    right: 4,
    width: 24,
    height: 24,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 12,
    backgroundColor: PastelInk,
  },
  text: { color: PastelInk, textAlign: 'center' },
});
