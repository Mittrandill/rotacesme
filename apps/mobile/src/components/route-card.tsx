import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/app-text';
import { FavoriteButton } from '@/components/favorite-button';
import { GlassCard } from '@/components/glass-card';
import { SourceInfo } from '@/components/meta';
import { TypeBadge } from '@/components/type-badge';
import { formatTime, transportTypeLabels } from '@/lib/format';
import { spacing, useTheme } from '@/lib/theme';
import type { RouteSchedule, RouteWithRelations } from '@/types/database';

type RouteCardProps = {
  route: RouteWithRelations;
  nextSchedule?: RouteSchedule | null;
};

export function RouteCard({ route, nextSchedule }: RouteCardProps) {
  const { colors } = useTheme();
  const router = useRouter();

  const endpoints = [route.start_region?.name, route.end_region?.name].filter(Boolean).join(' → ');
  const subtitle = endpoints || transportTypeLabels[route.transport_type];

  return (
    <GlassCard onPress={() => router.push(`/route/${route.id}`)} accessibilityLabel={route.title}>
      <View style={styles.top}>
        <TypeBadge transportType={route.transport_type} />
        <View style={styles.titleArea}>
          <AppText variant="heading">{route.title}</AppText>
          <AppText variant="caption" color="sage">
            {subtitle}
          </AppText>
        </View>
        <FavoriteButton item={{ id: route.id, type: 'route', title: route.title, subtitle }} />
      </View>

      <View style={styles.bottom}>
        {nextSchedule ? (
          <View style={styles.next}>
            <Ionicons name="time-outline" size={16} color={colors.mint} />
            <AppText variant="time" color="mint">
              {formatTime(nextSchedule.departure_time)}
            </AppText>
            <AppText variant="caption" color="sage">
              yaklaşan sefer
            </AppText>
          </View>
        ) : (
          <AppText variant="caption" color="sage">
            Bugün için planlı sefer görünmüyor
          </AppText>
        )}
        {route.estimated_duration_minutes ? (
          <AppText variant="caption" color="sage">
            ~{route.estimated_duration_minutes} dk
          </AppText>
        ) : null}
      </View>
      <SourceInfo source={route.source} lastVerifiedAt={route.last_verified_at} />
    </GlassCard>
  );
}

const styles = StyleSheet.create({
  top: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  titleArea: {
    flex: 1,
    gap: 2,
  },
  bottom: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: spacing.md,
  },
  next: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
});
