import { Text, type TextProps } from 'react-native';

import { Colors, Typography } from '@/constants/theme';

type AppTextProps = TextProps & {
  variant?: keyof typeof Typography;
  color?: keyof typeof Colors;
};

export function AppText({ variant = 'body', color = 'text', style, ...props }: AppTextProps) {
  return <Text style={[Typography[variant], { color: Colors[color] }, style]} {...props} />;
}
