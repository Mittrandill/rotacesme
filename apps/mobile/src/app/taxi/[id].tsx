import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Pressable, StyleSheet, View } from 'react-native';

import { AppText } from '@/components/app-text';
import { FavoriteButton } from '@/components/favorite-button';
import { GlassCard } from '@/components/glass-card';
import { LegalDisclaimer, SourceInfo } from '@/components/meta';
import { Screen } from '@/components/screen';
import { ErrorState, LoadingState } from '@/components/states';
import { callPhoneNumber, openMap } from '@/lib/linking';
import { radius, spacing, useTheme } from '@/lib/theme';
import { useFetch } from '@/lib/use-fetch';
import { getTaxiStandById } from '@/services/taxis.service';

export default function TaxiDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { colors } = useTheme();
  const router = useRouter();

  const stand = useFetch(() => getTaxiStandById(id), [id]);

  if (stand.loading) {
    return (
      <Screen scroll={false}>
        <LoadingState label="Taksi durağı yükleniyor…" />
      </Screen>
    );
  }
  if (stand.error || !stand.data) {
    return (
      <Screen scroll={false}>
        <ErrorState message="Taksi durağı bilgisi yüklenemedi." onRetry={stand.retry} />
      </Screen>
    );
  }

  const detail = stand.data;

  return (
    <Screen>
      <View style={styles.header}>
        <View style={[styles.icon, { backgroundColor: colors.glassStrong }]}>
          <Ionicons name="car" size={24} color={colors.foam} />
        </View>
        <View style={styles.headerText}>
          <AppText variant="title">{detail.name}</AppText>
          <AppText variant="caption" color="sage">
            {[detail.region?.name, detail.address].filter(Boolean).join(' · ')}
          </AppText>
        </View>
        <FavoriteButton
          item={{ id: detail.id, type: 'taxi_stand', title: detail.name, subtitle: detail.region?.name ?? undefined }}
        />
      </View>

      {detail.working_hours ? (
        <GlassCard style={styles.infoRow}>
          <Ionicons name="time-outline" size={18} color={colors.mint} />
          <AppText>Çalışma saatleri: {detail.working_hours}</AppText>
        </GlassCard>
      ) : null}

      {detail.description ? <AppText color="sage">{detail.description}</AppText> : null}

      <Pressable
        onPress={() => callPhoneNumber(detail.phone)}
        accessibilityRole="button"
        accessibilityLabel={`${detail.name} durağını ara`}
        style={[styles.callBtn, { backgroundColor: colors.mint }]}>
        <Ionicons name="call" size={20} color={colors.onMint} />
        <AppText variant="bodyStrong" color="onMint">
          {detail.phone}
        </AppText>
      </Pressable>

      {detail.secondary_phone ? (
        <Pressable
          onPress={() => callPhoneNumber(detail.secondary_phone!)}
          accessibilityRole="button"
          style={[styles.secondaryBtn, { backgroundColor: colors.glassStrong, borderColor: colors.glassBorder }]}>
          <Ionicons name="call-outline" size={18} color={colors.foam} />
          <AppText variant="bodyStrong">{detail.secondary_phone}</AppText>
        </Pressable>
      ) : null}

      {detail.latitude != null && detail.longitude != null ? (
        <Pressable
          onPress={() => openMap(Number(detail.latitude), Number(detail.longitude), detail.name)}
          accessibilityRole="button"
          style={[styles.secondaryBtn, { backgroundColor: colors.glassStrong, borderColor: colors.glassBorder }]}>
          <Ionicons name="map-outline" size={18} color={colors.foam} />
          <AppText variant="bodyStrong">Haritada Aç</AppText>
        </Pressable>
      ) : null}

      <Pressable
        onPress={() => router.push(`/feedback?entityType=taxi_stand&entityId=${detail.id}`)}
        accessibilityRole="button"
        style={[styles.secondaryBtn, { backgroundColor: colors.glassStrong, borderColor: colors.glassBorder }]}>
        <Ionicons name="flag-outline" size={18} color={colors.foam} />
        <AppText variant="bodyStrong">Hatalı Bilgi Bildir</AppText>
      </Pressable>

      <SourceInfo source={detail.source} lastVerifiedAt={detail.last_verified_at} />
      <LegalDisclaimer />
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingTop: spacing.md,
  },
  icon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerText: {
    flex: 1,
    gap: 2,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  callBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    minHeight: 56,
    borderRadius: radius.pill,
    marginTop: spacing.md,
  },
  secondaryBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    minHeight: 52,
    borderRadius: radius.pill,
    borderWidth: 1,
  },
});
