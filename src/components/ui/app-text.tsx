import { Text, type TextProps } from 'react-native';

import { Typography } from '@/constants/theme';
import type { ColorName } from '@/constants/themes';
import { useColors } from '@/providers/theme-context';

type AppTextProps = TextProps & {
  variant?: keyof typeof Typography;
  color?: ColorName;
};

export function AppText({ variant = 'body', color = 'text', style, ...props }: AppTextProps) {
  const colors = useColors();
  return <Text style={[Typography[variant], { color: colors[color] }, style]} {...props} />;
}
