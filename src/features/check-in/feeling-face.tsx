import { Image } from 'react-native';

import type { Feeling } from '@/features/check-in/check-in-api';

const FACES: Record<Feeling, number> = {
  calm: require('@/assets/images/feelings/calm.png'),
  happy: require('@/assets/images/feelings/happy.png'),
  grateful: require('@/assets/images/feelings/grateful.png'),
  hopeful: require('@/assets/images/feelings/hopeful.png'),
  relieved: require('@/assets/images/feelings/relieved.png'),
  lonely: require('@/assets/images/feelings/lonely.png'),
  anxious: require('@/assets/images/feelings/anxious.png'),
  sad: require('@/assets/images/feelings/sad.png'),
  angry: require('@/assets/images/feelings/angry.png'),
  confused: require('@/assets/images/feelings/confused.png'),
};

/** Decorative: the name of the feeling is always written next to it. */
export function FeelingFace({ feeling, size }: { feeling: Feeling; size: number }) {
  return <Image accessible={false} source={FACES[feeling]} style={{ width: size, height: size }} />;
}
