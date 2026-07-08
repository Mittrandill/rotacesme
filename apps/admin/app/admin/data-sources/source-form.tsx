import { Button, Card, Field, Input, LinkButton, Select, Textarea } from "@/components/ui";
import type { DataSource } from "@/lib/types";

const sourceTypes = [
  { value: "official", label: "Resmî" },
  { value: "open_data", label: "Açık veri" },
  { value: "business", label: "İşletme bildirimi" },
  { value: "manual", label: "Elle girilen" },
  { value: "other", label: "Diğer" },
];

export function SourceForm({
  source,
  action,
}: {
  source?: DataSource;
  action: (formData: FormData) => void;
}) {
  return (
    <Card className="max-w-2xl">
      <form action={action} className="space-y-5">
        <Field label="Kaynak adı">
          <Input name="name" defaultValue={source?.name} required />
        </Field>
        <Field label="Tür">
          <Select name="source_type" defaultValue={source?.source_type ?? "manual"}>
            {sourceTypes.map((t) => (
              <option key={t.value} value={t.value}>
                {t.label}
              </option>
            ))}
          </Select>
        </Field>
        <Field label="URL">
          <Input name="url" type="url" defaultValue={source?.url ?? ""} placeholder="https://…" />
        </Field>
        <Field label="Açıklama">
          <Textarea name="description" defaultValue={source?.description ?? ""} />
        </Field>
        <Field label="Lisans notu">
          <Input name="license_note" defaultValue={source?.license_note ?? ""} />
        </Field>
        <label className="flex items-center gap-2 text-sm text-foam">
          <input type="checkbox" name="is_active" defaultChecked={source?.is_active ?? true} />
          Aktif
        </label>
        <div className="flex gap-3 pt-2">
          <Button type="submit">{source ? "Kaydet" : "Ekle"}</Button>
          <LinkButton href="/admin/data-sources" variant="secondary">
            Vazgeç
          </LinkButton>
        </div>
      </form>
    </Card>
  );
}
