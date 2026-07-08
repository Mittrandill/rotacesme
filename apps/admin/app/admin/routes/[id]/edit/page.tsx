import { notFound } from "next/navigation";

import { Button, Card, Field, Input, PageHeader, Select, Textarea } from "@/components/ui";
import { createClient } from "@/lib/supabase/server";
import {
  dayOptions,
  directionOptions,
  seasonOptions,
} from "./options";
import {
  addSchedules,
  addStop,
  updateRoute,
} from "../../actions";
import { RouteForm } from "../../route-form";
import type { DataSource, Region, Route, RouteSchedule, RouteStop } from "@/lib/types";

import { DeleteScheduleButton, DeleteStopButton } from "./delete-buttons";

function formatTime(t: string) {
  return t.slice(0, 5);
}

export default async function EditRoutePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const supabase = await createClient();

  const [{ data: routeData }, { data: regions }, { data: sources }, { data: stops }, { data: schedules }] =
    await Promise.all([
      supabase.from("routes").select("*").eq("id", id).maybeSingle(),
      supabase.from("regions").select("*").order("sort_order"),
      supabase.from("data_sources").select("*").order("name"),
      supabase.from("route_stops").select("*").eq("route_id", id).order("stop_order"),
      supabase.from("route_schedules").select("*").eq("route_id", id).order("departure_time"),
    ]);

  if (!routeData) notFound();
  const route = routeData as Route;
  const regionList = (regions ?? []) as Region[];
  const sourceList = (sources ?? []) as DataSource[];
  const stopList = (stops ?? []) as RouteStop[];
  const scheduleList = (schedules ?? []) as RouteSchedule[];

  const updateAction = updateRoute.bind(null, id);
  const addStopAction = addStop.bind(null, id);
  const addSchedulesAction = addSchedules.bind(null, id);

  return (
    <div className="space-y-8">
      <PageHeader title={`Düzenle: ${route.title}`} />

      <RouteForm route={route} regions={regionList} sources={sourceList} action={updateAction} />

      {/* Duraklar */}
      <section>
        <h2 className="mb-3 font-display text-lg font-semibold text-foam">Duraklar</h2>
        <div className="grid gap-4 lg:grid-cols-2">
          <Card>
            {stopList.length === 0 ? (
              <p className="text-sm text-sage">Henüz durak yok.</p>
            ) : (
              <ol className="space-y-2">
                {stopList.map((stop) => (
                  <li
                    key={stop.id}
                    className="flex items-center justify-between gap-3 rounded-xl border border-glass-border bg-panel px-3 py-2"
                  >
                    <span className="flex items-center gap-3">
                      <span className="font-mono text-xs text-sage">{stop.stop_order}</span>
                      <span className="text-sm text-foam">{stop.stop_name}</span>
                    </span>
                    <DeleteStopButton routeId={id} stopId={stop.id} />
                  </li>
                ))}
              </ol>
            )}
          </Card>

          <Card>
            <h3 className="mb-3 text-sm font-semibold text-foam">Durak ekle</h3>
            <form action={addStopAction} className="space-y-3">
              <Field label="Durak adı">
                <Input name="stop_name" required placeholder="Çeşme Otogar" />
              </Field>
              <div className="grid grid-cols-2 gap-3">
                <Field label="Sıra">
                  <Input name="stop_order" type="number" defaultValue={stopList.length + 1} />
                </Field>
                <Field label="Bölge">
                  <Select name="region_id" defaultValue="">
                    <option value="">— Yok —</option>
                    {regionList.map((r) => (
                      <option key={r.id} value={r.id}>
                        {r.name}
                      </option>
                    ))}
                  </Select>
                </Field>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <Field label="Enlem">
                  <Input name="latitude" placeholder="38.32" />
                </Field>
                <Field label="Boylam">
                  <Input name="longitude" placeholder="26.30" />
                </Field>
              </div>
              <Button type="submit" variant="secondary">
                Durak ekle
              </Button>
            </form>
          </Card>
        </div>
      </section>

      {/* Sefer saatleri */}
      <section>
        <h2 className="mb-3 font-display text-lg font-semibold text-foam">Sefer Saatleri</h2>
        <div className="grid gap-4 lg:grid-cols-2">
          <Card>
            {scheduleList.length === 0 ? (
              <p className="text-sm text-sage">Henüz sefer saati yok.</p>
            ) : (
              <ul className="flex flex-wrap gap-2">
                {scheduleList.map((s) => (
                  <li
                    key={s.id}
                    className="flex items-center gap-2 rounded-xl border border-glass-border bg-panel px-3 py-1.5"
                  >
                    <span className="font-mono text-sm text-foam">{formatTime(s.departure_time)}</span>
                    <span className="text-[10px] uppercase text-sage">
                      {s.direction === "outbound" ? "gidiş" : "dönüş"}
                    </span>
                    <DeleteScheduleButton routeId={id} scheduleId={s.id} />
                  </li>
                ))}
              </ul>
            )}
          </Card>

          <Card>
            <h3 className="mb-3 text-sm font-semibold text-foam">Saat ekle</h3>
            <form action={addSchedulesAction} className="space-y-3">
              <Field label="Saatler" hint="Virgül veya satırla ayır: 07:00, 07:30, 08:00">
                <Textarea name="times" required placeholder="07:00, 07:30, 08:00" />
              </Field>
              <div className="grid grid-cols-3 gap-3">
                <Field label="Yön">
                  <Select name="direction" defaultValue="outbound">
                    {directionOptions.map((o) => (
                      <option key={o.value} value={o.value}>
                        {o.label}
                      </option>
                    ))}
                  </Select>
                </Field>
                <Field label="Gün">
                  <Select name="day_type" defaultValue="all">
                    {dayOptions.map((o) => (
                      <option key={o.value} value={o.value}>
                        {o.label}
                      </option>
                    ))}
                  </Select>
                </Field>
                <Field label="Sezon">
                  <Select name="season_type" defaultValue="all_year">
                    {seasonOptions.map((o) => (
                      <option key={o.value} value={o.value}>
                        {o.label}
                      </option>
                    ))}
                  </Select>
                </Field>
              </div>
              <Field label="Kaynak">
                <Select name="source_id" defaultValue={route.source_id ?? ""}>
                  <option value="">— Yok —</option>
                  {sourceList.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.name}
                    </option>
                  ))}
                </Select>
              </Field>
              <Button type="submit" variant="secondary">
                Saatleri ekle
              </Button>
            </form>
          </Card>
        </div>
      </section>
    </div>
  );
}
