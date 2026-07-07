import type { RouteSchedule, TransportType } from '@/types/database';

export const transportTypeLabels: Record<TransportType, string> = {
  minibus: 'Dolmuş',
  bus: 'Otobüs',
  taxi: 'Taksi',
  ferry: 'Feribot',
  other: 'Diğer',
};

/** "07:30:00" → "07:30" */
export function formatTime(time: string): string {
  return time.slice(0, 5);
}

/** ISO tarih → "30 Haziran 2026" */
export function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString('tr-TR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

function currentDayType(date: Date): RouteSchedule['day_type'] {
  const day = date.getDay();
  if (day === 0) return 'sunday';
  if (day === 6) return 'saturday';
  return 'weekday';
}

/** Kabaca yaz sezonu: Mayıs–Ekim. */
function currentSeason(date: Date): 'summer' | 'winter' {
  const month = date.getMonth() + 1;
  return month >= 5 && month <= 10 ? 'summer' : 'winter';
}

export function scheduleMatchesToday(schedule: RouteSchedule, now: Date = new Date()): boolean {
  const dayOk = schedule.day_type === 'all' || schedule.day_type === currentDayType(now);
  const seasonOk = schedule.season_type === 'all_year' || schedule.season_type === currentSeason(now);
  return dayOk && seasonOk;
}

/** Bugüne uyan saatler içinden şu andan sonraki ilk kalkışı bulur. */
export function nextDeparture(
  schedules: RouteSchedule[],
  now: Date = new Date()
): RouteSchedule | null {
  const nowMinutes = now.getHours() * 60 + now.getMinutes();
  const todays = schedules
    .filter((s) => scheduleMatchesToday(s, now))
    .sort((a, b) => a.departure_time.localeCompare(b.departure_time));

  for (const schedule of todays) {
    const [h, m] = schedule.departure_time.split(':').map(Number);
    if (h * 60 + m >= nowMinutes) return schedule;
  }
  return null;
}

export const dayTypeLabels: Record<RouteSchedule['day_type'], string> = {
  weekday: 'Hafta içi',
  saturday: 'Cumartesi',
  sunday: 'Pazar',
  holiday: 'Resmî tatil',
  all: 'Her gün',
};

export const seasonTypeLabels: Record<RouteSchedule['season_type'], string> = {
  summer: 'Yaz',
  winter: 'Kış',
  all_year: 'Tüm yıl',
};

export const directionLabels: Record<RouteSchedule['direction'], string> = {
  outbound: 'Gidiş',
  return: 'Dönüş',
};
