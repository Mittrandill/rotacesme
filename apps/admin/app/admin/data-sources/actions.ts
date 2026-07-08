"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

import { createClient } from "@/lib/supabase/server";

function parse(formData: FormData) {
  return {
    name: String(formData.get("name") ?? "").trim(),
    source_type: String(formData.get("source_type") ?? "manual"),
    url: String(formData.get("url") ?? "").trim() || null,
    description: String(formData.get("description") ?? "").trim() || null,
    license_note: String(formData.get("license_note") ?? "").trim() || null,
    is_active: formData.get("is_active") === "on",
  };
}

export async function createDataSource(formData: FormData) {
  const supabase = await createClient();
  const { error } = await supabase.from("data_sources").insert(parse(formData));
  if (error) throw new Error(error.message);
  revalidatePath("/admin/data-sources");
  redirect("/admin/data-sources");
}

export async function updateDataSource(id: string, formData: FormData) {
  const supabase = await createClient();
  const { error } = await supabase.from("data_sources").update(parse(formData)).eq("id", id);
  if (error) throw new Error(error.message);
  revalidatePath("/admin/data-sources");
  redirect("/admin/data-sources");
}
