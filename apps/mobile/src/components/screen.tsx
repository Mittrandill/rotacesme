import { LinearGradient } from 'expo-linear-gradient';
import { ScrollView, StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { spacing, useTheme } from '@/lib/theme';

const MAX_CONTENT_WIDTH = 680;

type ScreenProps = {
  children: React.ReactNode;
  scroll?: boolean;
  contentStyle?: StyleProp<ViewStyle>;
};

/**
 * Ekran zemini: abyss düz renk + üstte deepsea → transparent gradyan (PRD 01 §5).
 * Web'de içerik ortalanır ve 680px ile sınırlanır.
 */
export function Screen({ children, scroll = true, contentStyle }: ScreenProps) {
  const { colors } = useTheme();

  const body = scroll ? (
    <ScrollView
      style={styles.flex}
      contentContainerStyle={[styles.content, contentStyle]}
      showsVerticalScrollIndicator={false}>
      {children}
    </ScrollView>
  ) : (
    <View style={[styles.flex, styles.content, contentStyle]}>{children}</View>
  );

  return (
    <View style={[styles.flex, { backgroundColor: colors.abyss }]}>
      <LinearGradient
        colors={[colors.deepsea, 'transparent']}
        style={styles.gradient}
        pointerEvents="none"
      />
      <SafeAreaView style={styles.safe} edges={['top', 'left', 'right']}>
        <View style={styles.centerer}>
          <View style={styles.maxWidth}>{body}</View>
        </View>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  gradient: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 260,
    opacity: 0.55,
  },
  safe: {
    flex: 1,
  },
  centerer: {
    flex: 1,
    alignItems: 'center',
  },
  maxWidth: {
    flex: 1,
    width: '100%',
    maxWidth: MAX_CONTENT_WIDTH,
  },
  content: {
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.lg,
    paddingBottom: spacing.section * 2,
    gap: spacing.md,
  },
});
