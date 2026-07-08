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

function parse(formData: FormData) {
  const name = String(formData.get("name") ?? "").trim();
  const slugInput = String(formData.get("slug") ?? "").trim();
  const lat = String(formData.get("latitude") ?? "").trim();
  const lng = String(formData.get("longitude") ?? "").trim();
  return {
    name,
    slug: slugInput || slugify(name),
    region_id: String(formData.get("region_id") ?? "") || null,
    phone: String(formData.get("phone") ?? "").trim(),
    secondary_phone: String(formData.get("secondary_phone") ?? "").trim() || null,
    address: String(formData.get("address") ?? "").trim() || null,
    working_hours: String(formData.get("working_hours") ?? "").trim() || null,
    description: String(formData.get("description") ?? "").trim() || null,
    latitude: lat ? Number(lat) : null,
    longitude: lng ? Number(lng) : null,
    source_id: String(formData.get("source_id") ?? "") || null,
    permission_status: String(formData.get("permission_status") ?? "pending"),
    is_featured: formData.get("is_featured") === "on",
    is_active: formData.get("is_active") === "on",
  };
}

export async function createTaxiStand(formData: FormData) {
  const supabase = await createClient();
  const { error } = await supabase.from("taxi_stands").insert(parse(formData));
  if (error) throw new Error(error.message);
  revalidatePath("/admin/taxi-stands");
  redirect("/admin/taxi-stands");
}

export async function updateTaxiStand(id: string, formData: FormData) {
  const supabase = await createClient();
  const { error } = await supabase.from("taxi_stands").update(parse(formData)).eq("id", id);
  if (error) throw new Error(error.message);
  revalidatePath("/admin/taxi-stands");
  redirect("/admin/taxi-stands");
}

export async function verifyTaxiStand(id: string) {
  const supabase = await createClient();
  await supabase
    .from("taxi_stands")
    .update({ last_verified_at: new Date().toISOString() })
    .eq("id", id);
  revalidatePath("/admin/taxi-stands");
}

export async function toggleTaxiStandActive(id: string, next: boolean) {
  const supabase = await createClient();
  await supabase.from("taxi_stands").update({ is_active: next }).eq("id", id);
  revalidatePath("/admin/taxi-stands");
}
