import { useRouter } from 'expo-router';
import { Pressable, StyleSheet } from 'react-native';

import { AppText } from '@/components/app-text';
import { GlassCard } from '@/components/glass-card';
import { Screen } from '@/components/screen';
import { spacing, useTheme } from '@/lib/theme';
import { useFetch } from '@/lib/use-fetch';
import { getAppSettings } from '@/services/app-settings.service';

export default function DisclaimerScreen() {
  const { colors } = useTheme();
  const router = useRouter();
  const settings = useFetch(getAppSettings);

  const officialNote =
    settings.data?.official_status_note ??
    'Bu uygulama bağımsız bir ulaşım rehberi uygulamasıdır. Resmi belediye veya ulaşım kurumu uygulaması değildir.';
  const disclaimer =
    settings.data?.legal_disclaimer ??
    'Sefer saatleri, güzergâhlar ve iletişim bilgileri değişiklik gösterebilir. Yolculuk öncesi ilgili kurum, işletme veya durak ile teyit etmeniz önerilir.';

  return (
    <Screen>
      <AppText variant="title" style={{ paddingTop: spacing.md }}>
        Yasal Açıklama
      </AppText>

      <GlassCard strong style={[styles.highlight, { borderLeftColor: colors.amber }]}>
        <AppText variant="bodyStrong">Bağımsızlık beyanı</AppText>
        <AppText color="sage">{officialNote}</AppText>
      </GlassCard>

      <GlassCard>
        <AppText variant="bodyStrong">Sorumluluk reddi</AppText>
        <AppText color="sage">{disclaimer}</AppText>
      </GlassCard>

      <AppText variant="heading" style={styles.section}>
        Daha fazla
      </AppText>
      <Pressable onPress={() => router.push('/legal/sources')} accessibilityRole="link">
        <GlassCard style={styles.link}>
          <AppText variant="bodyStrong">Veri Kaynakları</AppText>
        </GlassCard>
      </Pressable>
      <Pressable onPress={() => router.push('/legal/privacy')} accessibilityRole="link">
        <GlassCard style={styles.link}>
          <AppText variant="bodyStrong">Gizlilik Politikası</AppText>
        </GlassCard>
      </Pressable>
      <Pressable onPress={() => router.push('/legal/terms')} accessibilityRole="link">
        <GlassCard style={styles.link}>
          <AppText variant="bodyStrong">Kullanım Şartları</AppText>
        </GlassCard>
      </Pressable>
    </Screen>
  );
}

const styles = StyleSheet.create({
  highlight: {
    borderLeftWidth: 3,
    gap: spacing.sm,
  },
  section: {
    marginTop: spacing.lg,
  },
  link: {
    marginBottom: spacing.xs,
  },
});
