import { Pressable, ScrollView, StyleSheet } from 'react-native';

import { AppText } from '@/components/app-text';
import { radius, spacing, useTheme } from '@/lib/theme';

type Segment<T extends string> = { value: T; label: string };

type SegmentControlProps<T extends string> = {
  segments: Segment<T>[];
  value: T;
  onChange: (value: T) => void;
};

/** Hap biçimli segment kontrol — referans görseldeki ESHOT/DOLMUŞ anahtarı. */
export function SegmentControl<T extends string>({ segments, value, onChange }: SegmentControlProps<T>) {
  const { colors } = useTheme();

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={[styles.track, { backgroundColor: colors.glassBg, borderColor: colors.glassBorder }]}>
      {segments.map((segment) => {
        const active = segment.value === value;
        return (
          <Pressable
            key={segment.value}
            onPress={() => onChange(segment.value)}
            accessibilityRole="button"
            accessibilityState={{ selected: active }}
            style={[styles.segment, active && { backgroundColor: colors.mint }]}>
            <AppText variant="bodyStrong" color={active ? 'onMint' : 'sage'}>
              {segment.label}
            </AppText>
          </Pressable>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  track: {
    flexDirection: 'row',
    borderRadius: radius.pill,
    borderWidth: 1,
    padding: spacing.xs,
    gap: spacing.xs,
  },
  segment: {
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.md,
    borderRadius: radius.pill,
    minHeight: 48,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
