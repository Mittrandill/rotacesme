-- Çeşme Rota — şema (bkz. docs/prd/02-veritabani.md)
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
