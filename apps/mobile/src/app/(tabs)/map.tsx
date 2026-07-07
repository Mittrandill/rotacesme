import { useMemo, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import MapView, { Marker } from 'react-native-maps';

import { AppText } from '@/components/app-text';
import { GlassCard } from '@/components/glass-card';
import { spacing, useTheme } from '@/lib/theme';
import { useFetch } from '@/lib/use-fetch';
import { getPopularRegions } from '@/services/regions.service';
import { getTaxiStands } from '@/services/taxis.service';

// Google Maps koyu stil (Android); iOS'ta Apple Maps varsayılan görünümde kalır.
const darkMapStyle = [
  { elementType: 'geometry', stylers: [{ color: '#0e1714' }] },
  { elementType: 'labels.text.fill', stylers: [{ color: '#8fa79c' }] },
  { elementType: 'labels.text.stroke', stylers: [{ color: '#0b1210' }] },
  { featureType: 'water', elementType: 'geometry', stylers: [{ color: '#12332a' }] },
  { featureType: 'road', elementType: 'geometry', stylers: [{ color: '#1a2420' }] },
  { featureType: 'poi', stylers: [{ visibility: 'off' }] },
];

export default function MapScreen() {
  const { colors, isDark } = useTheme();
  const [selected, setSelected] = useState<{ title: string; subtitle?: string } | null>(null);

  const stands = useFetch(getTaxiStands);
  const regions = useFetch(getPopularRegions);

  const markers = useMemo(() => {
    const items: { id: string; lat: number; lng: number; title: string; subtitle?: string; kind: 'taxi' | 'region' }[] = [];
    for (const stand of stands.data ?? []) {
      if (stand.latitude != null && stand.longitude != null) {
        items.push({
          id: `taxi-${stand.id}`,
          lat: Number(stand.latitude),
          lng: Number(stand.longitude),
          title: stand.name,
          subtitle: stand.phone,
          kind: 'taxi',
        });
      }
    }
    for (const region of regions.data ?? []) {
      if (region.latitude != null && region.longitude != null) {
        items.push({
          id: `region-${region.id}`,
          lat: Number(region.latitude),
          lng: Number(region.longitude),
          title: region.name,
          kind: 'region',
        });
      }
    }
    return items;
  }, [stands.data, regions.data]);

  return (
    <View style={[styles.container, { backgroundColor: colors.abyss }]}>
      <MapView
        style={StyleSheet.absoluteFill}
        customMapStyle={isDark ? darkMapStyle : []}
        initialRegion={{
          latitude: 38.31,
          longitude: 26.33,
          latitudeDelta: 0.2,
          longitudeDelta: 0.2,
        }}>
        {markers.map((item) => (
          <Marker
            key={item.id}
            coordinate={{ latitude: item.lat, longitude: item.lng }}
            pinColor={item.kind === 'taxi' ? colors.mint : undefined}
            onPress={() => setSelected({ title: item.title, subtitle: item.subtitle })}
          />
        ))}
      </MapView>
      {selected ? (
        <View style={styles.sheet} pointerEvents="box-none">
          <GlassCard strong style={styles.sheetCard}>
            <AppText variant="bodyStrong">{selected.title}</AppText>
            {selected.subtitle ? (
              <AppText variant="caption" color="sage">
                {selected.subtitle}
              </AppText>
            ) : null}
          </GlassCard>
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  sheet: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: spacing.xl,
    alignItems: 'center',
  },
  sheetCard: {
    minWidth: 260,
    maxWidth: 400,
  },
});
