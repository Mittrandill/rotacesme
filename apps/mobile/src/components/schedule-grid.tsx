import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/app-text';
import { dayTypeLabels, formatTime, seasonTypeLabels } from '@/lib/format';
import { radius, spacing, useTheme } from '@/lib/theme';
import type { RouteSchedule } from '@/types/database';

type ScheduleGridProps = {
  schedules: RouteSchedule[];
  highlightId?: string | null;
};

/** Saatleri gün tipi + sezon gruplarında mono grid olarak gösterir. */
export function ScheduleGrid({ schedules, highlightId }: ScheduleGridProps) {
  const { colors } = useTheme();

  const groups = new Map<string, RouteSchedule[]>();
  for (const schedule of schedules) {
    const key = `${dayTypeLabels[schedule.day_type]} · ${seasonTypeLabels[schedule.season_type]}`;
    const list = groups.get(key) ?? [];
    list.push(schedule);
    groups.set(key, list);
  }

  return (
    <View style={styles.groups}>
      {[...groups.entries()].map(([label, items]) => (
        <View key={label} style={styles.group}>
          <AppText variant="caption" color="sage">
            {label}
          </AppText>
          <View style={styles.grid}>
            {items.map((schedule) => {
              const highlighted = schedule.id === highlightId;
              return (
                <View
                  key={schedule.id}
                  style={[
                    styles.cell,
                    { backgroundColor: highlighted ? colors.mint : colors.glassBg, borderColor: colors.glassBorder },
                  ]}>
                  <AppText variant="time" color={highlighted ? 'onMint' : 'foam'}>
                    {formatTime(schedule.departure_time)}
                  </AppText>
                </View>
              );
            })}
          </View>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  groups: {
    gap: spacing.lg,
  },
  group: {
    gap: spacing.sm,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  cell: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: radius.badge,
    borderWidth: 1,
    minWidth: 72,
    alignItems: 'center',
  },
});
