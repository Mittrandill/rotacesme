"use server";

import { revalidatePath } from "next/cache";

import { createClient } from "@/lib/supabase/server";

export async function updateSettings(formData: FormData) {
  const supabase = await createClient();
  const keys = ["global_last_updated_at", "legal_disclaimer", "official_status_note"];

  for (const key of keys) {
    const value = String(formData.get(key) ?? "");
    const { error } = await supabase
      .from("app_settings")
      .upsert({ key, value }, { onConflict: "key" });
    if (error) throw new Error(error.message);
  }

  revalidatePath("/admin/settings");
}

export async function touchLastUpdated() {
  const supabase = await createClient();
  await supabase
    .from("app_settings")
    .upsert({ key: "global_last_updated_at", value: new Date().toISOString() }, { onConflict: "key" });
  revalidatePath("/admin/settings");
}
