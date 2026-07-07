import { useMemo, useState } from 'react';
import { View } from 'react-native';

import { AppText } from '@/components/app-text';
import { Screen } from '@/components/screen';
import { SegmentControl } from '@/components/segment-control';
import { EmptyState, ErrorState, LoadingState } from '@/components/states';
import { TaxiCard } from '@/components/taxi-card';
import { spacing } from '@/lib/theme';
import { useFetch } from '@/lib/use-fetch';
import { getTaxiStands } from '@/services/taxis.service';

export default function TaxisScreen() {
  const stands = useFetch(getTaxiStands);
  const [regionSlug, setRegionSlug] = useState('all');

  const regionSegments = useMemo(() => {
    const seen = new Map<string, string>();
    for (const stand of stands.data ?? []) {
      if (stand.region) seen.set(stand.region.slug, stand.region.name);
    }
    return [
      { value: 'all', label: 'Tümü' },
      ...[...seen.entries()].map(([slug, name]) => ({ value: slug, label: name })),
    ];
  }, [stands.data]);

  const filtered = useMemo(() => {
    if (!stands.data) return [];
    if (regionSlug === 'all') return stands.data;
    return stands.data.filter((s) => s.region?.slug === regionSlug);
  }, [stands.data, regionSlug]);

  return (
    <Screen>
      <View style={{ paddingTop: spacing.md, gap: spacing.lg }}>
        <AppText variant="title">Taksi Durakları</AppText>
        {regionSegments.length > 1 ? (
          <SegmentControl segments={regionSegments} value={regionSlug} onChange={setRegionSlug} />
        ) : null}
      </View>

      {stands.loading ? (
        <LoadingState label="Taksi durakları yükleniyor…" />
      ) : stands.error ? (
        <ErrorState message="Taksi durakları yüklenemedi. İnterneti kontrol edip tekrar dene." onRetry={stands.retry} />
      ) : filtered.length === 0 ? (
        <EmptyState icon="car" title="Bu bölgede kayıtlı taksi durağı yok" />
      ) : (
        filtered.map((stand) => <TaxiCard key={stand.id} stand={stand} />)
      )}
    </Screen>
  );
}
