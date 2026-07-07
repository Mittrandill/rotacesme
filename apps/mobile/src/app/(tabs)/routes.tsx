import { useLocalSearchParams } from 'expo-router';
import { useMemo, useState } from 'react';
import { View } from 'react-native';

import { AppText } from '@/components/app-text';
import { RouteCard } from '@/components/route-card';
import { Screen } from '@/components/screen';
import { SegmentControl } from '@/components/segment-control';
import { EmptyState, ErrorState, LoadingState } from '@/components/states';
import { nextDeparture } from '@/lib/format';
import { spacing } from '@/lib/theme';
import { useFetch } from '@/lib/use-fetch';
import { getRoutes, getSchedulesByRouteIds } from '@/services/routes.service';
import type { TransportType } from '@/types/database';

type Filter = 'all' | 'minibus' | 'bus' | 'other';

export default function RoutesScreen() {
  const params = useLocalSearchParams<{ type?: string }>();
  const initial: Filter =
    params.type === 'minibus' || params.type === 'bus' ? (params.type as Filter) : 'all';
  const [filter, setFilter] = useState<Filter>(initial);

  const routes = useFetch(getRoutes);
  const routeIds = useMemo(() => (routes.data ?? []).map((r) => r.id), [routes.data]);
  const schedules = useFetch(() => getSchedulesByRouteIds(routeIds), [routeIds.join(',')]);

  const filtered = useMemo(() => {
    if (!routes.data) return [];
    if (filter === 'all') return routes.data;
    if (filter === 'other') return routes.data.filter((r) => !['minibus', 'bus'].includes(r.transport_type));
    return routes.data.filter((r) => r.transport_type === (filter as TransportType));
  }, [routes.data, filter]);

  const nextByRoute = useMemo(() => {
    const map = new Map<string, ReturnType<typeof nextDeparture>>();
    if (schedules.data) {
      for (const route of routes.data ?? []) {
        map.set(
          route.id,
          nextDeparture(schedules.data.filter((s) => s.route_id === route.id))
        );
      }
    }
    return map;
  }, [schedules.data, routes.data]);

  return (
    <Screen>
      <View style={{ paddingTop: spacing.md, gap: spacing.lg }}>
        <AppText variant="title">Güzergâhlar</AppText>
        <SegmentControl
          segments={[
            { value: 'all', label: 'Tümü' },
            { value: 'minibus', label: 'Dolmuş' },
            { value: 'bus', label: 'Otobüs' },
            { value: 'other', label: 'Diğer' },
          ]}
          value={filter}
          onChange={setFilter}
        />
      </View>

      {routes.loading ? (
        <LoadingState label="Güzergâhlar yükleniyor…" />
      ) : routes.error ? (
        <ErrorState message="Güzergâhlar yüklenemedi. İnterneti kontrol edip tekrar dene." onRetry={routes.retry} />
      ) : filtered.length === 0 ? (
        <EmptyState icon="git-branch" title="Bu filtreye uyan hat yok" hint="Farklı bir ulaşım tipi seçmeyi dene." />
      ) : (
        filtered.map((route) => (
          <RouteCard key={route.id} route={route} nextSchedule={nextByRoute.get(route.id)} />
        ))
      )}
    </Screen>
  );
}
