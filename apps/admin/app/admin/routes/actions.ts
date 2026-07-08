"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

import { createClient } from "@/lib/supabase/server";

function slugify(value: string) {
  return value
    .toLowerCase()
    .replace(/ç/g, "c").replace(/ğ/g, "g").replace(/ı/g, "i")
    .replace(/ö/g, "o").replace(/ş/g, "s").replace(/ü/g, "u")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

function parseRoute(formData: FormData) {
  const title = String(formData.get("title") ?? "").trim();
  const slugInput = String(formData.get("slug") ?? "").trim();
  const duration = String(formData.get("estimated_duration_minutes") ?? "").trim();
  return {
    title,
    slug: slugInput || slugify(title),
    transport_type: String(formData.get("transport_type") ?? "minibus"),
    start_region_id: String(formData.get("start_region_id") ?? "") || null,
    end_region_id: String(formData.get("end_region_id") ?? "") || null,
    description: String(formData.get("description") ?? "").trim() || null,
    estimated_duration_minutes: duration ? Number(duration) : null,
    source_id: String(formData.get("source_id") ?? "") || null,
    source_url: String(formData.get("source_url") ?? "").trim() || null,
    warning_note: String(formData.get("warning_note") ?? "").trim() || null,
    is_featured: formData.get("is_featured") === "on",
    is_active: formData.get("is_active") === "on",
  };
}

export async function createRoute(formData: FormData) {
  const supabase = await createClient();
  const { data, error } = await supabase.from("routes").insert(parseRoute(formData)).select("id").single();
  if (error) throw new Error(error.message);
  revalidatePath("/admin/routes");
  redirect(`/admin/routes/${data.id}/edit`);
}

export async function updateRoute(id: string, formData: FormData) {
  const supabase = await createClient();
  const { error } = await supabase.from("routes").update(parseRoute(formData)).eq("id", id);
  if (error) throw new Error(error.message);
  revalidatePath("/admin/routes");
  revalidatePath(`/admin/routes/${id}/edit`);
}

export async function verifyRoute(id: string) {
  const supabase = await createClient();
  await supabase.from("routes").update({ last_verified_at: new Date().toISOString() }).eq("id", id);
  revalidatePath("/admin/routes");
}

export async function toggleRouteActive(id: string, next: boolean) {
  const supabase = await createClient();
  await supabase.from("routes").update({ is_active: next }).eq("id", id);
  revalidatePath("/admin/routes");
}

// --- Duraklar ---
export async function addStop(routeId: string, formData: FormData) {
  const supabase = await createClient();
  const lat = String(formData.get("latitude") ?? "").trim();
  const lng = String(formData.get("longitude") ?? "").trim();
  const { error } = await supabase.from("route_stops").insert({
    route_id: routeId,
    stop_name: String(formData.get("stop_name") ?? "").trim(),
    region_id: String(formData.get("region_id") ?? "") || null,
    stop_order: Number(formData.get("stop_order") ?? 0),
    latitude: lat ? Number(lat) : null,
    longitude: lng ? Number(lng) : null,
    note: String(formData.get("note") ?? "").trim() || null,
  });
  if (error) throw new Error(error.message);
  revalidatePath(`/admin/routes/${routeId}/edit`);
}

export async function deleteStop(routeId: string, stopId: string) {
  const supabase = await createClient();
  await supabase.from("route_stops").delete().eq("id", stopId);
  revalidatePath(`/admin/routes/${routeId}/edit`);
}

// --- Sefer saatleri (çoklu ekleme) ---
export async function addSchedules(routeId: string, formData: FormData) {
  const supabase = await createClient();
  const raw = String(formData.get("times") ?? "");
  const times = raw
    .split(/[,\n]/)
    .map((t) => t.trim())
    .filter((t) => /^\d{1,2}:\d{2}$/.test(t));
  if (times.length === 0) return;

  const rows = times.map((time) => ({
    route_id: routeId,
    direction: String(formData.get("direction") ?? "outbound"),
    day_type: String(formData.get("day_type") ?? "all"),
    season_type: String(formData.get("season_type") ?? "all_year"),
    departure_time: time,
    source_id: String(formData.get("source_id") ?? "") || null,
  }));

  const { error } = await supabase.from("route_schedules").insert(rows);
  if (error) throw new Error(error.message);
  revalidatePath(`/admin/routes/${routeId}/edit`);
}

export async function deleteSchedule(routeId: string, scheduleId: string) {
  const supabase = await createClient();
  await supabase.from("route_schedules").delete().eq("id", scheduleId);
  revalidatePath(`/admin/routes/${routeId}/edit`);
}
