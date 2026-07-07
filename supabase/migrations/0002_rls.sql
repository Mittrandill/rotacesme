-- Çeşme Rota — RLS politikaları (bkz. docs/prd/02-veritabani.md)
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
