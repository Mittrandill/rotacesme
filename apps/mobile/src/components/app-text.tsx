import { Text, type StyleProp, type TextProps, type TextStyle } from 'react-native';

import { type, useTheme } from '@/lib/theme';

type Variant = keyof typeof type;

type AppTextProps = TextProps & {
  variant?: Variant;
  color?: 'foam' | 'sage' | 'mint' | 'coral' | 'onMint' | 'amber';
  style?: StyleProp<TextStyle>;
};

export function AppText({ variant = 'body', color = 'foam', style, ...rest }: AppTextProps) {
  const { colors } = useTheme();
  return <Text {...rest} style={[type[variant], { color: colors[color] }, style]} />;
}
