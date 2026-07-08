"use server";

import { revalidatePath } from "next/cache";

import { createClient } from "@/lib/supabase/server";

export async function updateFeedback(id: string, formData: FormData) {
  const supabase = await createClient();
  const { error } = await supabase
    .from("feedback_reports")
    .update({
      status: String(formData.get("status") ?? "new"),
      admin_note: String(formData.get("admin_note") ?? "").trim() || null,
    })
    .eq("id", id);
  if (error) throw new Error(error.message);
  revalidatePath("/admin/feedback");
  revalidatePath(`/admin/feedback/${id}`);
}
