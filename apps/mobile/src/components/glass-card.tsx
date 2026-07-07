import { Pressable, StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';

import { radius, spacing, useTheme } from '@/lib/theme';

type GlassCardProps = {
  children: React.ReactNode;
  onPress?: () => void;
  strong?: boolean;
  style?: StyleProp<ViewStyle>;
  accessibilityLabel?: string;
};

/** Buzlu cam kart — tasarım dilinin temel yüzeyi (PRD 01 §4). */
export function GlassCard({ children, onPress, strong, style, accessibilityLabel }: GlassCardProps) {
  const { colors } = useTheme();

  const surface = {
    backgroundColor: strong ? colors.glassStrong : colors.glassBg,
    borderColor: colors.glassBorder,
  };

  if (!onPress) {
    return <View style={[styles.card, surface, style]}>{children}</View>;
  }

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      style={({ pressed }) => [styles.card, surface, pressed && styles.pressed, style]}>
      {children}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: radius.card,
    borderWidth: 1,
    padding: spacing.lg,
  },
  pressed: {
    opacity: 0.8,
  },
});
