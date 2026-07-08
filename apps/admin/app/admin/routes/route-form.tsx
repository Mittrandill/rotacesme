import { Button, Card, Field, Input, LinkButton, Select, Textarea } from "@/components/ui";
import type { DataSource, Region, Route } from "@/lib/types";

const transportTypes = [
  { value: "minibus", label: "Dolmuş" },
  { value: "bus", label: "Otobüs" },
  { value: "taxi", label: "Taksi" },
  { value: "ferry", label: "Feribot" },
  { value: "other", label: "Diğer" },
];

export function RouteForm({
  route,
  regions,
  sources,
  action,
}: {
  route?: Route;
  regions: Region[];
  sources: DataSource[];
  action: (formData: FormData) => void;
}) {
  return (
    <Card className="max-w-2xl">
      <form action={action} className="space-y-5">
        <Field label="Hat adı">
          <Input name="title" defaultValue={route?.title} required placeholder="760 Çeşme – Urla" />
        </Field>
        <Field label="Slug" hint="Boş bırakırsan addan üretilir.">
          <Input name="slug" defaultValue={route?.slug} />
        </Field>
        <Field label="Ulaşım tipi">
          <Select name="transport_type" defaultValue={route?.transport_type ?? "minibus"}>
            {transportTypes.map((t) => (
              <option key={t.value} value={t.value}>
                {t.label}
              </option>
            ))}
          </Select>
        </Field>
        <div className="grid grid-cols-2 gap-4">
          <Field label="Başlangıç bölgesi">
            <Select name="start_region_id" defaultValue={route?.start_region_id ?? ""}>
              <option value="">— Seçilmedi —</option>
              {regions.map((r) => (
                <option key={r.id} value={r.id}>
                  {r.name}
                </option>
              ))}
            </Select>
          </Field>
          <Field label="Bitiş bölgesi">
            <Select name="end_region_id" defaultValue={route?.end_region_id ?? ""}>
              <option value="">— Seçilmedi —</option>
              {regions.map((r) => (
                <option key={r.id} value={r.id}>
                  {r.name}
                </option>
              ))}
            </Select>
          </Field>
        </div>
        <Field label="Açıklama">
          <Textarea name="description" defaultValue={route?.description ?? ""} />
        </Field>
        <Field label="Tahmini süre (dk)">
          <Input
            name="estimated_duration_minutes"
            type="number"
            defaultValue={route?.estimated_duration_minutes ?? ""}
          />
        </Field>
        <div className="grid grid-cols-2 gap-4">
          <Field label="Kaynak">
            <Select name="source_id" defaultValue={route?.source_id ?? ""}>
              <option value="">— Seçilmedi —</option>
              {sources.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name}
                </option>
              ))}
            </Select>
          </Field>
          <Field label="Kaynak URL">
            <Input name="source_url" type="url" defaultValue={route?.source_url ?? ""} />
          </Field>
        </div>
        <Field label="Uyarı notu">
          <Input name="warning_note" defaultValue={route?.warning_note ?? ""} />
        </Field>
        <div className="flex gap-6">
          <label className="flex items-center gap-2 text-sm text-foam">
            <input type="checkbox" name="is_featured" defaultChecked={route?.is_featured ?? false} />
            Öne çıkan
          </label>
          <label className="flex items-center gap-2 text-sm text-foam">
            <input type="checkbox" name="is_active" defaultChecked={route?.is_active ?? true} />
            Aktif
          </label>
        </div>
        <div className="flex gap-3 pt-2">
          <Button type="submit">{route ? "Kaydet" : "Oluştur ve devam et"}</Button>
          <LinkButton href="/admin/routes" variant="secondary">
            Vazgeç
          </LinkButton>
        </div>
      </form>
    </Card>
  );
}
