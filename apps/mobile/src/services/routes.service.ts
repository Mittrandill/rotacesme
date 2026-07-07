import { supabase } from '@/lib/supabase';
import type { RouteDetail, RouteSchedule, RouteWithRelations } from '@/types/database';

const ROUTE_SELECT = `
  *,
  start_region:regions!routes_start_region_id_fkey(id, name, slug),
  end_region:regions!routes_end_region_id_fkey(id, name, slug),
  source:data_sources(id, name, url)
`;

export async function getRoutes(): Promise<RouteWithRelations[]> {
  const { data, error } = await supabase
    .from('routes')
    .select(ROUTE_SELECT)
    .eq('is_active', true)
    .order('is_featured', { ascending: false })
    .order('title');

  if (error) throw error;
  return data as unknown as RouteWithRelations[];
}

export async function getRouteById(id: string): Promise<RouteDetail> {
  const { data, error } = await supabase
    .from('routes')
    .select(
      `${ROUTE_SELECT},
      route_stops(*),
      route_schedules(*)`
    )
    .eq('id', id)
    .eq('is_active', true)
    .single();

  if (error) throw error;

  const detail = data as unknown as RouteDetail;
  detail.route_stops.sort((a, b) => a.stop_order - b.stop_order);
  detail.route_schedules.sort((a, b) => a.departure_time.localeCompare(b.departure_time));
  return detail;
}

/** Liste kartlarındaki "yaklaşan ilk sefer" için tüm aktif saatler. */
export async function getSchedulesByRouteIds(routeIds: string[]): Promise<RouteSchedule[]> {
  if (routeIds.length === 0) return [];
  const { data, error } = await supabase
    .from('route_schedules')
    .select('*')
    .in('route_id', routeIds)
    .eq('is_active', true);

  if (error) throw error;
  return data;
}
