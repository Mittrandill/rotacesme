import { Ionicons } from '@expo/vector-icons';
import { useRouter, type Href } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';

import { AppText } from '@/components/app-text';
import { GlassCard } from '@/components/glass-card';
import { RouteLineMotif } from '@/components/route-timeline';
import { Screen } from '@/components/screen';
import { formatDate } from '@/lib/format';
import { useFavorites } from '@/lib/favorites';
import { radius, spacing, useTheme } from '@/lib/theme';
import { useFetch } from '@/lib/use-fetch';
import { getAppSettings } from '@/services/app-settings.service';
import { getPopularRegions } from '@/services/regions.service';

type QuickAction = { icon: keyof typeof Ionicons.glyphMap; label: string; href: Href };

export default function HomeScreen() {
  const { colors } = useTheme();
  const router = useRouter();
  const { favorites } = useFavorites();
  const regions = useFetch(getPopularRegions);
  const settings = useFetch(getAppSettings);

  const quickActions: QuickAction[] = [
    { icon: 'bus-outline', label: 'Dolmuş Güzergâhları', href: '/routes?type=minibus' },
    { icon: 'time-outline', label: 'Otobüs Saatleri', href: '/routes?type=bus' },
    { icon: 'car', label: 'Taksi Durakları', href: '/taxis' },
    { icon: 'map', label: 'Haritada Göster', href: '/map' },
  ];

  const lastUpdated = settings.data?.global_last_updated_at;

  return (
    <Screen>
      <View style={styles.hero}>
        <AppText variant="hero">Nereye gitmek{'\n'}istersin?</AppText>
        <RouteLineMotif />
      </View>

      <Pressable
        onPress={() => router.push('/search')}
        accessibilityRole="search"
        style={[styles.search, { backgroundColor: colors.glassStrong, borderColor: colors.glassBorder }]}>
        <Ionicons name="search" size={20} color={colors.sage} />
        <AppText variant="body" color="sage">
          Alaçatı, Ilıca, Ildırı, taksi…
        </AppText>
      </Pressable>

      <View style={styles.quickGrid}>
        {quickActions.map((action) => (
          <GlassCard
            key={action.label}
            onPress={() => router.push(action.href)}
            style={styles.quickCard}
            accessibilityLabel={action.label}>
            <View style={[styles.quickIcon, { backgroundColor: colors.mintDim }]}>
              <Ionicons name={action.icon} size={22} color={colors.mint} />
            </View>
            <AppText variant="bodyStrong">{action.label}</AppText>
          </GlassCard>
        ))}
      </View>

      <View style={styles.sectionHeader}>
        <AppText variant="title">Popüler Bölgeler</AppText>
      </View>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.regionRow}>
        {(regions.data ?? []).map((region) => (
          <GlassCard
            key={region.id}
            onPress={() => router.push(`/search?q=${encodeURIComponent(region.name)}`)}
            style={styles.regionCard}
            accessibilityLabel={region.name}>
            <Ionicons name="location" size={18} color={colors.mint} />
            <AppText variant="bodyStrong">{region.name}</AppText>
          </GlassCard>
        ))}
      </ScrollView>

      {favorites.length > 0 ? (
        <>
          <View style={styles.sectionHeader}>
            <AppText variant="title">Favorilerin</AppText>
          </View>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.regionRow}>
            {favorites.map((fav) => (
              <GlassCard
                key={fav.id}
                onPress={() => router.push(fav.type === 'route' ? `/route/${fav.id}` : `/taxi/${fav.id}`)}
                style={[styles.favCard, { borderLeftColor: colors.mint }]}
                accessibilityLabel={fav.title}>
                <AppText variant="bodyStrong" numberOfLines={1}>
                  {fav.title}
                </AppText>
                {fav.subtitle ? (
                  <AppText variant="caption" color="sage" numberOfLines={1}>
                    {fav.subtitle}
                  </AppText>
                ) : null}
              </GlassCard>
            ))}
          </ScrollView>
        </>
      ) : null}

      <View style={styles.footer}>
        {lastUpdated ? (
          <AppText variant="caption" color="sage">
            Son güncelleme: {formatDate(lastUpdated)}
          </AppText>
        ) : null}
        <Pressable onPress={() => router.push('/legal/disclaimer')} accessibilityRole="link">
          <AppText variant="caption" color="sage" style={styles.underline}>
            Bu uygulama bağımsız bir ulaşım rehberidir — detaylar
          </AppText>
        </Pressable>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  hero: {
    paddingTop: spacing.xl,
    paddingBottom: spacing.lg,
  },
  search: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    minHeight: 56,
    borderRadius: radius.pill,
    borderWidth: 1,
    paddingHorizontal: spacing.xl,
    marginBottom: spacing.lg,
  },
  quickGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.md,
  },
  quickCard: {
    flexBasis: '47%',
    flexGrow: 1,
    gap: spacing.md,
  },
  quickIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sectionHeader: {
    marginTop: spacing.section,
    marginBottom: spacing.xs,
  },
  regionRow: {
    gap: spacing.md,
    paddingRight: spacing.xl,
  },
  regionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    paddingVertical: spacing.md,
  },
  favCard: {
    borderLeftWidth: 3,
    minWidth: 180,
    maxWidth: 240,
    gap: 2,
  },
  footer: {
    marginTop: spacing.section,
    gap: spacing.sm,
  },
  underline: {
    textDecorationLine: 'underline',
  },
});
