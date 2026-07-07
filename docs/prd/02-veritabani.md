# PRD 02 — Veritabanı (Supabase / PostgreSQL)

## Model

- **Public read, admin write**: aktif (`is_active = true`) kayıtlar anon key ile okunabilir; yazma yalnızca `admin_users` üyelerine açıktır.
- Tek istisna: `feedback_reports` tablosuna herkes insert edebilir (geri bildirim formu).
- RLS tüm tablolarda aktiftir.
- Migration dosyaları: `supabase/migrations/0001_init.sql` (şema) ve `supabase/migrations/0002_rls.sql` (politikalar). Seed: `supabase/seed.sql`.

## Tablolar

| Tablo | Amaç | Önemli alanlar |
|---|---|---|
| `admin_users` | Admin yetkisi | `user_id → auth.users`, `role` |
| `regions` | Bölgeler (Alaçatı, Ilıca…) | `slug` unique, `is_popular`, `sort_order`, koordinat |
| `data_sources` | Veri kaynakları | `source_type: official/open_data/business/manual/other`, `license_note` |
| `routes` | Güzergâhlar | `transport_type: minibus/bus/taxi/ferry/other`, başlangıç/bitiş bölge FK, `map_polyline`, `last_verified_at`, `warning_note` |
| `route_stops` | Güzergâh durakları | `route_id` cascade, `stop_order`, koordinat |
| `route_schedules` | Sefer saatleri | `direction: outbound/return`, `day_type: weekday/saturday/sunday/holiday/all`, `season_type: summer/winter/all_year`, `departure_time` |
| `taxi_stands` | Taksi durakları | `phone` zorunlu, `permission_status: verified/public_source/pending/removed_request`, `working_hours` |
| `feedback_reports` | Geri bildirim | `report_type`, `related_entity_type/id`, `status: new/reviewing/resolved/rejected`, `admin_note` |
| `app_settings` | Uygulama ayarları | `key` unique: `global_last_updated_at`, `legal_disclaimer`, `official_status_note` |

## Ortak Kalıplar

- PK: `uuid default gen_random_uuid()` (pgcrypto)
- `created_at` / `updated_at timestamptz default now()`; güncellenen tablolarda `set_updated_at()` trigger'ı
- Enum yerine `text + check` kısıtı (MVP'de esneklik için)
- Soft-visibility: silme yerine `is_active = false`

## Şema SQL (0001_init.sql)

```sql
create extension if not exists "pgcrypto";

create or replace function public.set_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

-- Admin kullanıcıları
create table public.admin_users (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null unique references auth.users(id) on delete cascade,
  role text not null default 'admin',
  created_at timestamptz not null default now()
);

create or replace function public.is_admin()
returns boolean as $$
begin
  return exists (
    select 1
    from public.admin_users
    where user_id = auth.uid()
  );
end;
$$ language plpgsql security definer set search_path = public;

-- Bölgeler
create table public.regions (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  description text,
  latitude numeric(10, 7),
  longitude numeric(10, 7),
  is_popular boolean not null default false,
  sort_order integer not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create trigger set_regions_updated_at
before update on public.regions
for each row execute function public.set_updated_at();

-- Veri kaynakları
create table public.data_sources (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  source_type text not null check (
    source_type in ('official', 'open_data', 'business', 'manual', 'other')
  ),
  url text,
  description text,
  license_note text,
  last_checked_at timestamptz,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create trigger set_data_sources_updated_at
before update on public.data_sources
for each row execute function public.set_updated_at();

-- Güzergâhlar
create table public.routes (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text not null unique,
  transport_type text not null check (
    transport_type in ('minibus', 'bus', 'taxi', 'ferry', 'other')
  ),
  start_region_id uuid references public.regions(id) on delete set null,
  end_region_id uuid references public.regions(id) on delete set null,
  description text,
  map_polyline text,
  estimated_duration_minutes integer,
  source_id uuid references public.data_sources(id) on delete set null,
  source_url text,
  last_verified_at timestamptz,
  warning_note text,
  is_featured boolean not null default false,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create trigger set_routes_updated_at
before update on public.routes
for each row execute function public.set_updated_at();

create index idx_routes_transport_type on public.routes(transport_type);
create index idx_routes_start_region on public.routes(start_region_id);
create index idx_routes_end_region on public.routes(end_region_id);
create index idx_routes_active on public.routes(is_active);

-- Güzergâh durakları
create table public.route_stops (
  id uuid primary key default gen_random_uuid(),
  route_id uuid not null references public.routes(id) on delete cascade,
  region_id uuid references public.regions(id) on delete set null,
  stop_name text not null,
  latitude numeric(10, 7),
  longitude numeric(10, 7),
  stop_order integer not null default 0,
  note text,
  created_at timestamptz not null default now()
);

create index idx_route_stops_route_id on public.route_stops(route_id);
create index idx_route_stops_order on public.route_stops(route_id, stop_order);

-- Sefer saatleri
create table public.route_schedules (
  id uuid primary key default gen_random_uuid(),
  route_id uuid not null references public.routes(id) on delete cascade,
  direction text not null check (
    direction in ('outbound', 'return')
  ),
  day_type text not null check (
    day_type in ('weekday', 'saturday', 'sunday', 'holiday', 'all')
  ),
  season_type text not null check (
    season_type in ('summer', 'winter', 'all_year')
  ),
  departure_time time not null,
  note text,
  source_id uuid references public.data_sources(id) on delete set null,
  last_verified_at timestamptz,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

create index idx_route_schedules_route_id on public.route_schedules(route_id);
create index idx_route_schedules_time on public.route_schedules(departure_time);
create index idx_route_schedules_active on public.route_schedules(is_active);

-- Taksi durakları
create table public.taxi_stands (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  region_id uuid references public.regions(id) on delete set null,
  phone text not null,
  secondary_phone text,
  address text,
  latitude numeric(10, 7),
  longitude numeric(10, 7),
  working_hours text,
  description text,
  source_id uuid references public.data_sources(id) on delete set null,
  source_url text,
  permission_status text not null default 'pending' check (
    permission_status in ('verified', 'public_source', 'pending', 'removed_request')
  ),
  last_verified_at timestamptz,
  is_featured boolean not null default false,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create trigger set_taxi_stands_updated_at
before update on public.taxi_stands
for each row execute function public.set_updated_at();

create index idx_taxi_stands_region_id on public.taxi_stands(region_id);
create index idx_taxi_stands_active on public.taxi_stands(is_active);

-- Geri bildirimler
create table public.feedback_reports (
  id uuid primary key default gen_random_uuid(),
  report_type text not null check (
    report_type in (
      'wrong_schedule',
      'wrong_phone',
      'wrong_route',
      'new_taxi_stand',
      'new_route',
      'other'
    )
  ),
  related_entity_type text check (
    related_entity_type in ('route', 'schedule', 'taxi_stand', 'region', 'other')
  ),
  related_entity_id uuid,
  message text not null,
  contact_info text,
  status text not null default 'new' check (
    status in ('new', 'reviewing', 'resolved', 'rejected')
  ),
  admin_note text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create trigger set_feedback_reports_updated_at
before update on public.feedback_reports
for each row execute function public.set_updated_at();

create index idx_feedback_status on public.feedback_reports(status);
create index idx_feedback_type on public.feedback_reports(report_type);

-- Uygulama ayarları
create table public.app_settings (
  id uuid primary key default gen_random_uuid(),
  key text not null unique,
  value text,
  description text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create trigger set_app_settings_updated_at
before update on public.app_settings
for each row execute function public.set_updated_at();
```

## RLS SQL (0002_rls.sql)

```sql
alter table public.admin_users enable row level security;
alter table public.regions enable row level security;
alter table public.data_sources enable row level security;
alter table public.routes enable row level security;
alter table public.route_stops enable row level security;
alter table public.route_schedules enable row level security;
alter table public.taxi_stands enable row level security;
alter table public.feedback_reports enable row level security;
alter table public.app_settings enable row level security;

-- Public read (aktif kayıtlar)
create policy "Public can read active regions"
on public.regions for select
using (is_active = true);

create policy "Public can read active data sources"
on public.data_sources for select
using (is_active = true);

create policy "Public can read active routes"
on public.routes for select
using (is_active = true);

create policy "Public can read route stops"
on public.route_stops for select
using (
  exists (
    select 1 from public.routes
    where routes.id = route_stops.route_id
    and routes.is_active = true
  )
);

create policy "Public can read active schedules"
on public.route_schedules for select
using (is_active = true);

create policy "Public can read active taxi stands"
on public.taxi_stands for select
using (is_active = true);

create policy "Public can read app settings"
on public.app_settings for select
using (true);

-- Feedback insert (herkes)
create policy "Public can create feedback"
on public.feedback_reports for insert
with check (true);

-- Admin full access
create policy "Admins can manage regions"
on public.regions for all
using (public.is_admin())
with check (public.is_admin());

create policy "Admins can manage data sources"
on public.data_sources for all
using (public.is_admin())
with check (public.is_admin());

create policy "Admins can manage routes"
on public.routes for all
using (public.is_admin())
with check (public.is_admin());

create policy "Admins can manage route stops"
on public.route_stops for all
using (public.is_admin())
with check (public.is_admin());

create policy "Admins can manage route schedules"
on public.route_schedules for all
using (public.is_admin())
with check (public.is_admin());

create policy "Admins can manage taxi stands"
on public.taxi_stands for all
using (public.is_admin())
with check (public.is_admin());

create policy "Admins can manage feedback"
on public.feedback_reports for all
using (public.is_admin())
with check (public.is_admin());

create policy "Admins can manage app settings"
on public.app_settings for all
using (public.is_admin())
with check (public.is_admin());
```

## TypeScript Tipleri

Her iki uygulamada `types/database.ts` olarak tutulur (kaynak bu PRD'dir):

```ts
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
```
