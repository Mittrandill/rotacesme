import { useRouter } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/app-text';
import { FavoriteButton } from '@/components/favorite-button';
import { GlassCard } from '@/components/glass-card';
import { Screen } from '@/components/screen';
import { EmptyState } from '@/components/states';
import { useFavorites } from '@/lib/favorites';
import { spacing, useTheme } from '@/lib/theme';

export default function FavoritesScreen() {
  const { colors } = useTheme();
  const router = useRouter();
  const { favorites } = useFavorites();

  const routes = favorites.filter((f) => f.type === 'route');
  const taxis = favorites.filter((f) => f.type === 'taxi_stand');

  return (
    <Screen>
      <View style={{ paddingTop: spacing.md }}>
        <AppText variant="title">Favoriler</AppText>
      </View>

      {favorites.length === 0 ? (
        <EmptyState
          icon="heart-outline"
          title="Henüz favorin yok"
          hint="Bir güzergâhın veya taksi durağının yanındaki kalbe dokun."
        />
      ) : (
        <>
          {routes.length > 0 ? (
            <>
              <AppText variant="heading" style={styles.section}>
                Güzergâhlar
              </AppText>
              {routes.map((fav) => (
                <GlassCard
                  key={fav.id}
                  onPress={() => router.push(`/route/${fav.id}`)}
                  style={[styles.card, { borderLeftColor: colors.mint }]}
                  accessibilityLabel={fav.title}>
                  <View style={styles.cardRow}>
                    <View style={styles.cardText}>
                      <AppText variant="bodyStrong">{fav.title}</AppText>
                      {fav.subtitle ? (
                        <AppText variant="caption" color="sage">
                          {fav.subtitle}
                        </AppText>
                      ) : null}
                    </View>
                    <FavoriteButton item={fav} />
                  </View>
                </GlassCard>
              ))}
            </>
          ) : null}

          {taxis.length > 0 ? (
            <>
              <AppText variant="heading" style={styles.section}>
                Taksi Durakları
              </AppText>
              {taxis.map((fav) => (
                <GlassCard
                  key={fav.id}
                  onPress={() => router.push(`/taxi/${fav.id}`)}
                  style={[styles.card, { borderLeftColor: colors.mint }]}
                  accessibilityLabel={fav.title}>
                  <View style={styles.cardRow}>
                    <View style={styles.cardText}>
                      <AppText variant="bodyStrong">{fav.title}</AppText>
                      {fav.subtitle ? (
                        <AppText variant="caption" color="sage">
                          {fav.subtitle}
                        </AppText>
                      ) : null}
                    </View>
                    <FavoriteButton item={fav} />
                  </View>
                </GlassCard>
              ))}
            </>
          ) : null}
        </>
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  section: {
    marginTop: spacing.lg,
  },
  card: {
    borderLeftWidth: 3,
  },
  cardRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  cardText: {
    flex: 1,
    gap: 2,
  },
});
