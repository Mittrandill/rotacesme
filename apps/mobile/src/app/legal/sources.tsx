import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, View } from 'react-native';

import { AppText } from '@/components/app-text';
import { GlassCard } from '@/components/glass-card';
import { Screen } from '@/components/screen';
import { EmptyState, ErrorState, LoadingState } from '@/components/states';
import { openUrl } from '@/lib/linking';
import { spacing, useTheme } from '@/lib/theme';
import { useFetch } from '@/lib/use-fetch';
import { getDataSources } from '@/services/data-sources.service';
import type { DataSource } from '@/types/database';

const sourceTypeLabels: Record<DataSource['source_type'], string> = {
  official: 'Resmî kaynak',
  open_data: 'Açık veri',
  business: 'İşletme bildirimi',
  manual: 'Elle girilen',
  other: 'Diğer',
};

export default function DataSourcesScreen() {
  const { colors } = useTheme();
  const sources = useFetch(getDataSources);

  return (
    <Screen>
      <AppText color="sage" style={{ paddingTop: spacing.md }}>
        Bu uygulamadaki ulaşım bilgileri aşağıdaki kaynaklardan derlenmiştir. Bilgiler değişebilir; kesin bilgi için
        ilgili kurum veya işletmeyle teyit önerilir.
      </AppText>

      {sources.loading ? (
        <LoadingState />
      ) : sources.error ? (
        <ErrorState onRetry={sources.retry} />
      ) : (sources.data ?? []).length === 0 ? (
        <EmptyState icon="document-text-outline" title="Kaynak bulunamadı" />
      ) : (
        (sources.data ?? []).map((source) => (
          <GlassCard key={source.id}>
            <View style={styles.row}>
              <View style={styles.text}>
                <AppText variant="bodyStrong">{source.name}</AppText>
                <AppText variant="caption" color="mint">
                  {sourceTypeLabels[source.source_type]}
                </AppText>
                {source.description ? (
                  <AppText variant="caption" color="sage">
                    {source.description}
                  </AppText>
                ) : null}
                {source.license_note ? (
                  <AppText variant="caption" color="sage">
                    Lisans: {source.license_note}
                  </AppText>
                ) : null}
              </View>
              {source.url ? (
                <Pressable
                  onPress={() => openUrl(source.url!)}
                  accessibilityRole="link"
                  accessibilityLabel={`${source.name} kaynağını aç`}
                  hitSlop={12}>
                  <Ionicons name="open-outline" size={20} color={colors.mint} />
                </Pressable>
              ) : null}
            </View>
          </GlassCard>
        ))
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.md,
  },
  text: {
    flex: 1,
    gap: 2,
  },
});
