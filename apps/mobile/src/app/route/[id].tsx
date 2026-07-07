import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useMemo, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { AppText } from '@/components/app-text';
import { FavoriteButton } from '@/components/favorite-button';
import { GlassCard } from '@/components/glass-card';
import { LegalDisclaimer, SourceInfo } from '@/components/meta';
import { RouteTimeline } from '@/components/route-timeline';
import { ScheduleGrid } from '@/components/schedule-grid';
import { Screen } from '@/components/screen';
import { SegmentControl } from '@/components/segment-control';
import { ErrorState, LoadingState } from '@/components/states';
import { formatTime, nextDeparture, transportTypeLabels } from '@/lib/format';
import { openMap } from '@/lib/linking';
import { TypeBadge } from '@/components/type-badge';
import { radius, spacing, useTheme } from '@/lib/theme';
import { useFetch } from '@/lib/use-fetch';
import { getRouteById } from '@/services/routes.service';

export default function RouteDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { colors } = useTheme();
  const router = useRouter();
  const [direction, setDirection] = useState<'outbound' | 'return'>('outbound');

  const route = useFetch(() => getRouteById(id), [id]);

  const directionSchedules = useMemo(
    () => (route.data?.route_schedules ?? []).filter((s) => s.direction === direction),
    [route.data, direction]
  );
  const next = useMemo(() => nextDeparture(directionSchedules), [directionSchedules]);

  if (route.loading) {
    return (
      <Screen scroll={false}>
        <LoadingState label="Güzergâh yükleniyor…" />
      </Screen>
    );
  }
  if (route.error || !route.data) {
    return (
      <Screen scroll={false}>
        <ErrorState message="Güzergâh bilgisi yüklenemedi." onRetry={route.retry} />
      </Screen>
    );
  }

  const detail = route.data;
  const endpoints = [detail.start_region?.name, detail.end_region?.name].filter(Boolean).join(' → ');
  const firstStop = detail.route_stops[0];

  return (
    <Screen>
      <View style={styles.header}>
        <TypeBadge transportType={detail.transport_type} size={48} />
        <View style={styles.headerText}>
          <AppText variant="title">{detail.title}</AppText>
          <AppText variant="caption" color="sage">
            {[transportTypeLabels[detail.transport_type], endpoints, detail.estimated_duration_minutes ? `~${detail.estimated_duration_minutes} dk` : null]
              .filter(Boolean)
              .join(' · ')}
          </AppText>
        </View>
        <FavoriteButton item={{ id: detail.id, type: 'route', title: detail.title, subtitle: endpoints }} />
      </View>

      {next ? (
        <GlassCard strong style={styles.nextCard}>
          <View style={[styles.liveBadge, { backgroundColor: colors.mintDim }]}>
            <View style={[styles.liveDot, { backgroundColor: colors.mint }]} />
            <AppText variant="caption" color="mint">
              yaklaşan
            </AppText>
          </View>
          <AppText variant="timeLarge" color="mint">
            {formatTime(next.departure_time)}
          </AppText>
          <AppText variant="caption" color="sage">
            Sıradaki sefer
          </AppText>
        </GlassCard>
      ) : null}

      {detail.description ? <AppText color="sage">{detail.description}</AppText> : null}

      {detail.route_stops.length > 0 ? (
        <>
          <AppText variant="heading" style={styles.section}>
            Duraklar
          </AppText>
          <GlassCard>
            <RouteTimeline stops={detail.route_stops} />
          </GlassCard>
        </>
      ) : null}

      <AppText variant="heading" style={styles.section}>
        Sefer Saatleri
      </AppText>
      <SegmentControl
        segments={[
          { value: 'outbound', label: 'Gidiş' },
          { value: 'return', label: 'Dönüş' },
        ]}
        value={direction}
        onChange={setDirection}
      />
      {directionSchedules.length > 0 ? (
        <ScheduleGrid schedules={directionSchedules} highlightId={next?.id} />
      ) : (
        <AppText variant="caption" color="sage">
          Bu yön için kayıtlı sefer saati yok.
        </AppText>
      )}

      <View style={styles.actions}>
        {firstStop?.latitude != null && firstStop?.longitude != null ? (
          <Pressable
            onPress={() => openMap(Number(firstStop.latitude), Number(firstStop.longitude), firstStop.stop_name)}
            accessibilityRole="button"
            style={[styles.primaryBtn, { backgroundColor: colors.mint }]}>
            <Ionicons name="map" size={18} color={colors.onMint} />
            <AppText variant="bodyStrong" color="onMint">
              Haritada Aç
            </AppText>
          </Pressable>
        ) : null}
        <Pressable
          onPress={() => router.push(`/feedback?entityType=route&entityId=${detail.id}`)}
          accessibilityRole="button"
          style={[styles.secondaryBtn, { backgroundColor: colors.glassStrong, borderColor: colors.glassBorder }]}>
          <Ionicons name="flag-outline" size={18} color={colors.foam} />
          <AppText variant="bodyStrong">Hatalı Bilgi Bildir</AppText>
        </Pressable>
      </View>

      {detail.warning_note ? (
        <AppText variant="caption" color="amber">
          {detail.warning_note}
        </AppText>
      ) : null}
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
  headerText: {
    flex: 1,
    gap: 2,
  },
  nextCard: {
    alignItems: 'center',
    gap: spacing.xs,
  },
  liveBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: radius.pill,
  },
  liveDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  section: {
    marginTop: spacing.lg,
  },
  actions: {
    gap: spacing.md,
    marginTop: spacing.lg,
  },
  primaryBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    minHeight: 52,
    borderRadius: radius.pill,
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
