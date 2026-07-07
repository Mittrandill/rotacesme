// Veritabanı tipleri — kaynak: docs/prd/02-veritabani.md
export type TransportType = 'minibus' | 'bus' | 'taxi' | 'ferry' | 'other';

export type Region = {
  id: string;
  name: string;
  slug: string;
  description?: string | null;
  latitude?: number | null;
  longitude?: number | null;
  is_popular: boolean;
  sort_order: number;
};

export type DataSource = {
  id: string;
  name: string;
  source_type: 'official' | 'open_data' | 'business' | 'manual' | 'other';
  url?: string | null;
  description?: string | null;
  license_note?: string | null;
};

export type Route = {
  id: string;
  title: string;
  slug: string;
  transport_type: TransportType;
  start_region_id?: string | null;
  end_region_id?: string | null;
  description?: string | null;
  map_polyline?: string | null;
  estimated_duration_minutes?: number | null;
  source_url?: string | null;
  last_verified_at?: string | null;
  warning_note?: string | null;
  is_featured: boolean;
};

export type RouteStop = {
  id: string;
  route_id: string;
  region_id?: string | null;
  stop_name: string;
  latitude?: number | null;
  longitude?: number | null;
  stop_order: number;
  note?: string | null;
};

export type RouteSchedule = {
  id: string;
  route_id: string;
  direction: 'outbound' | 'return';
  day_type: 'weekday' | 'saturday' | 'sunday' | 'holiday' | 'all';
  season_type: 'summer' | 'winter' | 'all_year';
  departure_time: string;
  note?: string | null;
  last_verified_at?: string | null;
};

export type TaxiStand = {
  id: string;
  name: string;
  slug: string;
  region_id?: string | null;
  phone: string;
  secondary_phone?: string | null;
  address?: string | null;
  latitude?: number | null;
  longitude?: number | null;
  working_hours?: string | null;
  description?: string | null;
  permission_status: 'verified' | 'public_source' | 'pending' | 'removed_request';
  last_verified_at?: string | null;
  is_featured: boolean;
};

export type FeedbackReportType =
  | 'wrong_schedule'
  | 'wrong_phone'
  | 'wrong_route'
  | 'new_taxi_stand'
  | 'new_route'
  | 'other';

export type AppSetting = {
  id: string;
  key: string;
  value?: string | null;
  description?: string | null;
};

// Join'li görünümler (servis katmanı dönüşleri)
export type RegionRef = Pick<Region, 'id' | 'name' | 'slug'>;
export type SourceRef = Pick<DataSource, 'id' | 'name' | 'url'>;

export type RouteWithRelations = Route & {
  start_region: RegionRef | null;
  end_region: RegionRef | null;
  source: SourceRef | null;
};

export type RouteDetail = RouteWithRelations & {
  route_stops: RouteStop[];
  route_schedules: RouteSchedule[];
};

export type TaxiStandWithRelations = TaxiStand & {
  region: RegionRef | null;
  source: SourceRef | null;
};
