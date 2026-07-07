import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, View } from 'react-native';

import { useTheme } from '@/lib/theme';
import type { TransportType } from '@/types/database';

const icons: Record<TransportType, keyof typeof Ionicons.glyphMap> = {
  minibus: 'bus-outline',
  bus: 'bus',
  taxi: 'car',
  ferry: 'boat',
  other: 'navigate',
};

/** Ulaşım tipi rozeti: mint=otobüs, amber=dolmuş, iris=feribot (PRD 01 §4). */
export function TypeBadge({ transportType, size = 40 }: { transportType: TransportType; size?: number }) {
  const { colors } = useTheme();

  const palette: Record<TransportType, { bg: string; fg: string }> = {
    bus: { bg: colors.mintDim, fg: colors.mint },
    minibus: { bg: colors.amberDim, fg: colors.amber },
    ferry: { bg: colors.irisDim, fg: colors.iris },
    taxi: { bg: colors.glassStrong, fg: colors.foam },
    other: { bg: colors.glassStrong, fg: colors.sage },
  };

  const { bg, fg } = palette[transportType];

  return (
    <View style={[styles.badge, { backgroundColor: bg, width: size, height: size, borderRadius: size / 2 }]}>
      <Ionicons name={icons[transportType]} size={size * 0.5} color={fg} />
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});
