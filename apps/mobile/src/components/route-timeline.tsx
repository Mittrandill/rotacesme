import { useEffect, useRef, useState } from 'react';
import { AccessibilityInfo, Animated, StyleSheet, View } from 'react-native';

import { AppText } from '@/components/app-text';
import { mintGlow, spacing, useTheme } from '@/lib/theme';
import type { RouteStop } from '@/types/database';

const DOT = 14;
const LINE_WIDTH = 3;

/**
 * İmza öğesi: "Canlı Rota Çizgisi" (PRD 01 §3).
 * Dikey durak zaman çizelgesi; kalkış durağı glow'lu nabız atan nokta,
 * aradakiler çizgiye bağlı dolu noktalar, varış boş halka.
 */
export function RouteTimeline({ stops }: { stops: RouteStop[] }) {
  const { colors } = useTheme();
  const pulse = useRef(new Animated.Value(1)).current;
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    AccessibilityInfo.isReduceMotionEnabled().then(setReduceMotion);
  }, []);

  useEffect(() => {
    if (reduceMotion) return;
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(pulse, { toValue: 1.5, duration: 900, useNativeDriver: true }),
        Animated.timing(pulse, { toValue: 1, duration: 900, useNativeDriver: true }),
      ])
    );
    loop.start();
    return () => loop.stop();
  }, [pulse, reduceMotion]);

  return (
    <View>
      {stops.map((stop, index) => {
        const isFirst = index === 0;
        const isLast = index === stops.length - 1;
        return (
          <View key={stop.id} style={styles.row}>
            <View style={styles.rail}>
              {!isFirst && <View style={[styles.line, { backgroundColor: colors.mint, opacity: 0.35 }]} />}
              {isFirst ? (
                <Animated.View
                  style={[
                    styles.dot,
                    mintGlow(colors.mint, 'strong'),
                    { backgroundColor: colors.mint, transform: [{ scale: pulse }] },
                  ]}
                />
              ) : isLast ? (
                <View style={[styles.dot, styles.hollow, { borderColor: colors.mint }]} />
              ) : (
                <View style={[styles.dot, styles.small, { backgroundColor: colors.mint, opacity: 0.7 }]} />
              )}
              {!isLast && <View style={[styles.line, { backgroundColor: colors.mint, opacity: 0.35 }]} />}
            </View>
            <View style={styles.content}>
              <AppText variant={isFirst || isLast ? 'bodyStrong' : 'body'}>{stop.stop_name}</AppText>
              {stop.note ? (
                <AppText variant="caption" color="sage">
                  {stop.note}
                </AppText>
              ) : null}
            </View>
          </View>
        );
      })}
    </View>
  );
}

/** Ana sayfa hero altındaki ince motif — imza öğesinin küçük hali. */
export function RouteLineMotif() {
  const { colors } = useTheme();
  return (
    <View style={styles.motif}>
      <View style={[styles.motifDot, mintGlow(colors.mint), { backgroundColor: colors.mint }]} />
      <View style={[styles.motifLine, { backgroundColor: colors.mint, opacity: 0.4 }]} />
      <View style={[styles.motifDot, styles.motifHollow, { borderColor: colors.mint }]} />
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    minHeight: 56,
  },
  rail: {
    width: DOT + spacing.sm,
    alignItems: 'center',
  },
  line: {
    width: LINE_WIDTH,
    flex: 1,
    borderRadius: LINE_WIDTH,
  },
  dot: {
    width: DOT,
    height: DOT,
    borderRadius: DOT / 2,
  },
  small: {
    width: DOT - 4,
    height: DOT - 4,
    borderRadius: (DOT - 4) / 2,
  },
  hollow: {
    backgroundColor: 'transparent',
    borderWidth: 2.5,
  },
  content: {
    flex: 1,
    paddingBottom: spacing.xl,
    paddingLeft: spacing.sm,
    marginTop: -2,
  },
  motif: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: spacing.md,
  },
  motifDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  motifLine: {
    height: 2,
    width: 96,
    borderRadius: 1,
  },
  motifHollow: {
    backgroundColor: 'transparent',
    borderWidth: 2,
  },
});
