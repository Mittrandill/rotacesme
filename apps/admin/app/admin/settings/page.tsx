import { Button, Card, Field, Input, PageHeader, Textarea } from "@/components/ui";
import { createClient } from "@/lib/supabase/server";
import type { AppSetting } from "@/lib/types";

import { updateSettings } from "./actions";

export default async function SettingsPage() {
  const supabase = await createClient();
  const { data } = await supabase.from("app_settings").select("*");
  const settings = (data ?? []) as AppSetting[];
  const get = (key: string) => settings.find((s) => s.key === key)?.value ?? "";

  return (
    <div>
      <PageHeader title="Ayarlar" description="Uygulama geneli metinler ve güncelleme tarihi." />
      <Card className="max-w-2xl">
        <form action={updateSettings} className="space-y-5">
          <Field
            label="Genel son güncelleme"
            hint="ISO tarih (örn. 2026-07-01T09:00:00Z). Uygulamanın ana sayfasında gösterilir."
          >
            <Input name="global_last_updated_at" defaultValue={get("global_last_updated_at")} />
          </Field>
          <Field label="Sorumluluk reddi metni">
            <Textarea name="legal_disclaimer" defaultValue={get("legal_disclaimer")} className="min-h-28" />
          </Field>
          <Field label="Resmî kurum uygulaması değildir notu">
            <Textarea name="official_status_note" defaultValue={get("official_status_note")} className="min-h-28" />
          </Field>
          <Button type="submit">Kaydet</Button>
        </form>
      </Card>
    </div>
  );
}
