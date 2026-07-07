import { Ionicons } from '@expo/vector-icons';
import { ActivityIndicator, Pressable, StyleSheet, View } from 'react-native';

import { AppText } from '@/components/app-text';
import { radius, spacing, useTheme } from '@/lib/theme';

export function LoadingState({ label = 'Yükleniyor…' }: { label?: string }) {
  const { colors } = useTheme();
  return (
    <View style={styles.container}>
      <ActivityIndicator color={colors.mint} size="large" />
      <AppText variant="caption" color="sage">
        {label}
      </AppText>
    </View>
  );
}

export function ErrorState({ message, onRetry }: { message?: string; onRetry?: () => void }) {
  const { colors } = useTheme();
  return (
    <View style={styles.container}>
      <Ionicons name="cloud-offline-outline" size={40} color={colors.sage} />
      <AppText variant="bodyStrong" style={styles.center}>
        Bilgiler yüklenemedi
      </AppText>
      <AppText variant="caption" color="sage" style={styles.center}>
        {message ?? 'İnternet bağlantını kontrol edip tekrar dene.'}
      </AppText>
      {onRetry ? (
        <Pressable
          onPress={onRetry}
          accessibilityRole="button"
          style={[styles.retry, { backgroundColor: colors.mint }]}>
          <AppText variant="bodyStrong" color="onMint">
            Tekrar dene
          </AppText>
        </Pressable>
      ) : null}
    </View>
  );
}

export function EmptyState({
  icon = 'compass-outline',
  title,
  hint,
}: {
  icon?: keyof typeof Ionicons.glyphMap;
  title: string;
  hint?: string;
}) {
  const { colors } = useTheme();
  return (
    <View style={styles.container}>
      <Ionicons name={icon} size={40} color={colors.sage} />
      <AppText variant="bodyStrong" style={styles.center}>
        {title}
      </AppText>
      {hint ? (
        <AppText variant="caption" color="sage" style={styles.center}>
          {hint}
        </AppText>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.md,
    padding: spacing.section,
    flexGrow: 1,
  },
  center: {
    textAlign: 'center',
  },
  retry: {
    marginTop: spacing.sm,
    paddingHorizontal: spacing.xxl,
    paddingVertical: spacing.md,
    borderRadius: radius.pill,
    minHeight: 48,
    justifyContent: 'center',
  },
});
