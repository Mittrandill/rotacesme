// Veritabanı tipleri — kaynak: docs/prd/02-veritabani.md
export type TransportType = "minibus" | "bus" | "taxi" | "ferry" | "other";

export type Region = {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  latitude: number | null;
  longitude: number | null;
  is_popular: boolean;
  sort_order: number;
  is_active: boolean;
  created_at: string;
  updated_at: string;
};

export type DataSource = {
  id: string;
  name: string;
  source_type: "official" | "open_data" | "business" | "manual" | "other";
  url: string | null;
  description: string | null;
  license_note: string | null;
  last_checked_at: string | null;
  is_active: boolean;
};

export type Route = {
  id: string;
  title: string;
  slug: string;
  transport_type: TransportType;
  start_region_id: string | null;
  end_region_id: string | null;
  description: string | null;
  map_polyline: string | null;
  estimated_duration_minutes: number | null;
  source_id: string | null;
  source_url: string | null;
  last_verified_at: string | null;
  warning_note: string | null;
  is_featured: boolean;
  is_active: boolean;
  created_at: string;
  updated_at: string;
};

export type RouteStop = {
  id: string;
  route_id: string;
  region_id: string | null;
  stop_name: string;
  latitude: number | null;
  longitude: number | null;
  stop_order: number;
  note: string | null;
};

export type RouteSchedule = {
  id: string;
  route_id: string;
  direction: "outbound" | "return";
  day_type: "weekday" | "saturday" | "sunday" | "holiday" | "all";
  season_type: "summer" | "winter" | "all_year";
  departure_time: string;
  note: string | null;
  source_id: string | null;
  last_verified_at: string | null;
  is_active: boolean;
};

export type TaxiStand = {
  id: string;
  name: string;
  slug: string;
  region_id: string | null;
  phone: string;
  secondary_phone: string | null;
  address: string | null;
  latitude: number | null;
  longitude: number | null;
  working_hours: string | null;
  description: string | null;
  source_id: string | null;
  source_url: string | null;
  permission_status: "verified" | "public_source" | "pending" | "removed_request";
  last_verified_at: string | null;
  is_featured: boolean;
  is_active: boolean;
};

export type FeedbackReport = {
  id: string;
  report_type:
    | "wrong_schedule"
    | "wrong_phone"
    | "wrong_route"
    | "new_taxi_stand"
    | "new_route"
    | "other";
  related_entity_type: "route" | "schedule" | "taxi_stand" | "region" | "other" | null;
  related_entity_id: string | null;
  message: string;
  contact_info: string | null;
  status: "new" | "reviewing" | "resolved" | "rejected";
  admin_note: string | null;
  created_at: string;
};

export type AppSetting = {
  id: string;
  key: string;
  value: string | null;
  description: string | null;
};

export const transportTypeLabels: Record<TransportType, string> = {
  minibus: "Dolmuş",
  bus: "Otobüs",
  taxi: "Taksi",
  ferry: "Feribot",
  other: "Diğer",
};

export const permissionStatusLabels: Record<TaxiStand["permission_status"], string> = {
  verified: "Doğrulandı",
  public_source: "Kamuya açık kaynak",
  pending: "Beklemede",
  removed_request: "Kaldırma talebi",
};

export const feedbackStatusLabels: Record<FeedbackReport["status"], string> = {
  new: "Yeni",
  reviewing: "İnceleniyor",
  resolved: "Çözüldü",
  rejected: "Reddedildi",
};

export const feedbackTypeLabels: Record<FeedbackReport["report_type"], string> = {
  wrong_schedule: "Yanlış sefer saati",
  wrong_phone: "Yanlış telefon",
  wrong_route: "Yanlış güzergâh",
  new_taxi_stand: "Yeni taksi durağı",
  new_route: "Yeni güzergâh",
  other: "Diğer",
};
