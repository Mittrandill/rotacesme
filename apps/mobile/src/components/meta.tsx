import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/app-text';
import { formatDate } from '@/lib/format';
import { radius, spacing, useTheme } from '@/lib/theme';
import type { SourceRef } from '@/types/database';

/** Kaynak adı + son doğrulama tarihi (PRD 00 ilke 3). */
export function SourceInfo({
  source,
  lastVerifiedAt,
}: {
  source?: SourceRef | null;
  lastVerifiedAt?: string | null;
}) {
  return (
    <View style={styles.sourceRow}>
      <AppText variant="caption" color="sage">
        {source ? `Kaynak: ${source.name}` : 'Kaynak belirtilmemiş'}
        {lastVerifiedAt
          ? ` · Son doğrulama: ${formatDate(lastVerifiedAt)}`
          : ' · Henüz doğrulanmadı'}
      </AppText>
    </View>
  );
}

/** Sabit teyit uyarısı — amber sol çizgili band (PRD 01 §4). */
export function LegalDisclaimer({ text }: { text?: string }) {
  const { colors } = useTheme();
  return (
    <View
      style={[
        styles.disclaimer,
        { backgroundColor: colors.glassBg, borderLeftColor: colors.amber, borderColor: colors.glassBorder },
      ]}>
      <AppText variant="caption" color="sage">
        {text ??
          'Sefer saatleri, güzergâhlar ve iletişim bilgileri değişiklik gösterebilir. Yolculuk öncesi ilgili kurum, işletme veya durak ile teyit etmeniz önerilir.'}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  sourceRow: {
    marginTop: spacing.xs,
  },
  disclaimer: {
    borderRadius: radius.badge,
    borderWidth: 1,
    borderLeftWidth: 3,
    padding: spacing.md,
  },
});
