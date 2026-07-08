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

function parseRegion(formData: FormData) {
  const name = String(formData.get("name") ?? "").trim();
  const slugInput = String(formData.get("slug") ?? "").trim();
  const lat = String(formData.get("latitude") ?? "").trim();
  const lng = String(formData.get("longitude") ?? "").trim();
  return {
    name,
    slug: slugInput || slugify(name),
    description: String(formData.get("description") ?? "").trim() || null,
    latitude: lat ? Number(lat) : null,
    longitude: lng ? Number(lng) : null,
    is_popular: formData.get("is_popular") === "on",
    sort_order: Number(formData.get("sort_order") ?? 0),
    is_active: formData.get("is_active") === "on",
  };
}

export async function createRegion(formData: FormData) {
  const supabase = await createClient();
  const { error } = await supabase.from("regions").insert(parseRegion(formData));
  if (error) throw new Error(error.message);
  revalidatePath("/admin/regions");
  redirect("/admin/regions");
}

export async function updateRegion(id: string, formData: FormData) {
  const supabase = await createClient();
  const { error } = await supabase.from("regions").update(parseRegion(formData)).eq("id", id);
  if (error) throw new Error(error.message);
  revalidatePath("/admin/regions");
  redirect("/admin/regions");
}

export async function toggleRegionActive(id: string, next: boolean) {
  const supabase = await createClient();
  await supabase.from("regions").update({ is_active: next }).eq("id", id);
  revalidatePath("/admin/regions");
}
