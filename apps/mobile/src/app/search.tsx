import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useMemo, useState } from 'react';
import { StyleSheet, TextInput, View } from 'react-native';

import { AppText } from '@/components/app-text';
import { GlassCard } from '@/components/glass-card';
import { Screen } from '@/components/screen';
import { EmptyState, LoadingState } from '@/components/states';
import { TypeBadge } from '@/components/type-badge';
import { fonts, radius, spacing, useTheme } from '@/lib/theme';
import { useFetch } from '@/lib/use-fetch';
import { getRoutes } from '@/services/routes.service';
import { getTaxiStands } from '@/services/taxis.service';

type Result =
  | { kind: 'route'; id: string; title: string; subtitle: string; transportType: 'minibus' | 'bus' | 'taxi' | 'ferry' | 'other' }
  | { kind: 'taxi'; id: string; title: string; subtitle: string };

export default function SearchScreen() {
  const { q } = useLocalSearchParams<{ q?: string }>();
  const { colors } = useTheme();
  const router = useRouter();
  const [query, setQuery] = useState(q ?? '');

  const routes = useFetch(getRoutes);
  const taxis = useFetch(getTaxiStands);

  const results = useMemo<Result[]>(() => {
    const term = query.trim().toLocaleLowerCase('tr');
    if (term.length === 0) return [];

    const routeResults: Result[] = (routes.data ?? [])
      .filter((r) => {
        const haystack = [r.title, r.start_region?.name, r.end_region?.name]
          .filter(Boolean)
          .join(' ')
          .toLocaleLowerCase('tr');
        return haystack.includes(term);
      })
      .map((r) => ({
        kind: 'route',
        id: r.id,
        title: r.title,
        subtitle: [r.start_region?.name, r.end_region?.name].filter(Boolean).join(' → '),
        transportType: r.transport_type,
      }));

    const taxiResults: Result[] = (taxis.data ?? [])
      .filter((t) => {
        const haystack = [t.name, t.region?.name].filter(Boolean).join(' ').toLocaleLowerCase('tr');
        return haystack.includes(term);
      })
      .map((t) => ({
        kind: 'taxi',
        id: t.id,
        title: t.name,
        subtitle: t.region?.name ?? 'Taksi durağı',
      }));

    return [...routeResults, ...taxiResults];
  }, [query, routes.data, taxis.data]);

  const loading = routes.loading || taxis.loading;

  return (
    <Screen>
      <View style={[styles.searchBar, { backgroundColor: colors.glassStrong, borderColor: colors.glassBorder }]}>
        <Ionicons name="search" size={20} color={colors.sage} />
        <TextInput
          value={query}
          onChangeText={setQuery}
          placeholder="Alaçatı, Ilıca, Ildırı, taksi…"
          placeholderTextColor={colors.sage}
          autoFocus
          style={[styles.input, { color: colors.foam }]}
          returnKeyType="search"
        />
        {query.length > 0 ? (
          <Ionicons name="close-circle" size={20} color={colors.sage} onPress={() => setQuery('')} />
        ) : null}
      </View>

      {loading ? (
        <LoadingState />
      ) : query.trim().length === 0 ? (
        <EmptyState icon="search" title="Aramak istediğin yeri yaz" hint="Bölge, güzergâh veya taksi durağı adı." />
      ) : results.length === 0 ? (
        <EmptyState icon="search" title={`"${query}" için sonuç yok`} hint="Farklı bir kelime dene." />
      ) : (
        results.map((result) => (
          <GlassCard
            key={`${result.kind}-${result.id}`}
            onPress={() => router.push(result.kind === 'route' ? `/route/${result.id}` : `/taxi/${result.id}`)}
            style={styles.resultCard}
            accessibilityLabel={result.title}>
            {result.kind === 'route' ? (
              <TypeBadge transportType={result.transportType} />
            ) : (
              <View style={[styles.taxiIcon, { backgroundColor: colors.glassStrong }]}>
                <Ionicons name="car" size={20} color={colors.foam} />
              </View>
            )}
            <View style={styles.resultText}>
              <AppText variant="bodyStrong">{result.title}</AppText>
              <AppText variant="caption" color="sage">
                {result.subtitle}
              </AppText>
            </View>
            <Ionicons name="chevron-forward" size={18} color={colors.sage} />
          </GlassCard>
        ))
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    minHeight: 56,
    borderRadius: radius.pill,
    borderWidth: 1,
    paddingHorizontal: spacing.xl,
    marginTop: spacing.sm,
  },
  input: {
    flex: 1,
    fontFamily: fonts.body,
    fontSize: 16,
    paddingVertical: spacing.md,
  },
  resultCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  taxiIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  resultText: {
    flex: 1,
    gap: 2,
  },
});
