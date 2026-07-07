import 'maplibre-gl/dist/maplibre-gl.css';

import maplibregl from 'maplibre-gl';
import { useEffect, useMemo, useRef, useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/app-text';
import { GlassCard } from '@/components/glass-card';
import { spacing, useTheme } from '@/lib/theme';
import { useFetch } from '@/lib/use-fetch';
import { getPopularRegions } from '@/services/regions.service';
import { getTaxiStands } from '@/services/taxis.service';

const CESME_CENTER: [number, number] = [26.33, 38.31];

const DARK_STYLE = 'https://basemaps.cartocdn.com/gl/dark-matter-gl-style/style.json';
const LIGHT_STYLE = 'https://basemaps.cartocdn.com/gl/positron-gl-style/style.json';

export default function MapScreen() {
  const { colors, isDark } = useTheme();
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<maplibregl.Map | null>(null);
  const [selected, setSelected] = useState<{ title: string; subtitle?: string } | null>(null);

  const stands = useFetch(getTaxiStands);
  const regions = useFetch(getPopularRegions);

  const markers = useMemo(() => {
    const items: { lat: number; lng: number; title: string; subtitle?: string; kind: 'taxi' | 'region' }[] = [];
    for (const stand of stands.data ?? []) {
      if (stand.latitude != null && stand.longitude != null) {
        items.push({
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
          lat: Number(region.latitude),
          lng: Number(region.longitude),
          title: region.name,
          kind: 'region',
        });
      }
    }
    return items;
  }, [stands.data, regions.data]);

  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;
    const map = new maplibregl.Map({
      container: containerRef.current,
      style: isDark ? DARK_STYLE : LIGHT_STYLE,
      center: CESME_CENTER,
      zoom: 11,
      attributionControl: { compact: true },
    });
    map.addControl(new maplibregl.NavigationControl({ showCompass: false }), 'top-right');
    mapRef.current = map;
    return () => {
      map.remove();
      mapRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    const created: maplibregl.Marker[] = [];
    for (const item of markers) {
      const el = document.createElement('div');
      const isTaxi = item.kind === 'taxi';
      el.style.cssText = [
        `width:${isTaxi ? 16 : 12}px`,
        `height:${isTaxi ? 16 : 12}px`,
        'border-radius:50%',
        `background:${isTaxi ? colors.mint : 'transparent'}`,
        isTaxi ? `box-shadow:0 0 12px ${colors.mint}` : `border:2.5px solid ${colors.mint}`,
        'cursor:pointer',
      ].join(';');
      el.setAttribute('role', 'button');
      el.setAttribute('aria-label', item.title);
      el.addEventListener('click', () => setSelected({ title: item.title, subtitle: item.subtitle }));
      const marker = new maplibregl.Marker({ element: el }).setLngLat([item.lng, item.lat]).addTo(map);
      created.push(marker);
    }
    return () => created.forEach((m) => m.remove());
  }, [markers, colors.mint]);

  return (
    <View style={[styles.container, { backgroundColor: colors.abyss }]}>
      <div ref={containerRef} style={{ position: 'absolute', inset: 0 }} />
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
