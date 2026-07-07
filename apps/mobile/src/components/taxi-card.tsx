import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Pressable, StyleSheet, View } from 'react-native';

import { AppText } from '@/components/app-text';
import { FavoriteButton } from '@/components/favorite-button';
import { GlassCard } from '@/components/glass-card';
import { SourceInfo } from '@/components/meta';
import { callPhoneNumber, openMap } from '@/lib/linking';
import { radius, spacing, useTheme } from '@/lib/theme';
import type { TaxiStandWithRelations } from '@/types/database';

export function TaxiCard({ stand }: { stand: TaxiStandWithRelations }) {
  const { colors } = useTheme();
  const router = useRouter();

  return (
    <GlassCard onPress={() => router.push(`/taxi/${stand.id}`)} accessibilityLabel={stand.name}>
      <View style={styles.top}>
        <View style={[styles.icon, { backgroundColor: colors.glassStrong }]}>
          <Ionicons name="car" size={20} color={colors.foam} />
        </View>
        <View style={styles.titleArea}>
          <AppText variant="heading">{stand.name}</AppText>
          <AppText variant="caption" color="sage">
            {[stand.region?.name, stand.working_hours].filter(Boolean).join(' · ')}
          </AppText>
        </View>
        <FavoriteButton
          item={{ id: stand.id, type: 'taxi_stand', title: stand.name, subtitle: stand.region?.name ?? undefined }}
        />
      </View>

      <View style={styles.actions}>
        <Pressable
          onPress={() => callPhoneNumber(stand.phone)}
          accessibilityRole="button"
          accessibilityLabel={`${stand.name} durağını ara`}
          style={[styles.call, { backgroundColor: colors.mint }]}>
          <Ionicons name="call" size={18} color={colors.onMint} />
          <AppText variant="bodyStrong" color="onMint">
            {stand.phone}
          </AppText>
        </Pressable>
        {stand.latitude != null && stand.longitude != null ? (
          <Pressable
            onPress={() => openMap(stand.latitude!, stand.longitude!, stand.name)}
            accessibilityRole="button"
            accessibilityLabel="Haritada aç"
            style={[styles.mapBtn, { backgroundColor: colors.glassStrong, borderColor: colors.glassBorder }]}>
            <Ionicons name="map-outline" size={18} color={colors.foam} />
          </Pressable>
        ) : null}
      </View>
      <SourceInfo source={stand.source} lastVerifiedAt={stand.last_verified_at} />
    </GlassCard>
  );
}

const styles = StyleSheet.create({
  top: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  icon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  titleArea: {
    flex: 1,
    gap: 2,
  },
  actions: {
    flexDirection: 'row',
    gap: spacing.md,
    marginTop: spacing.md,
  },
  call: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    borderRadius: radius.pill,
    minHeight: 52,
  },
  mapBtn: {
    width: 52,
    height: 52,
    borderRadius: radius.pill,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
