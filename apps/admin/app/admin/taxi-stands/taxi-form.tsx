import { Button, Card, Field, Input, LinkButton, Select, Textarea } from "@/components/ui";
import type { DataSource, Region, TaxiStand } from "@/lib/types";

const permissionOptions = [
  { value: "pending", label: "Beklemede" },
  { value: "verified", label: "Doğrulandı" },
  { value: "public_source", label: "Kamuya açık kaynak" },
  { value: "removed_request", label: "Kaldırma talebi" },
];

export function TaxiForm({
  stand,
  regions,
  sources,
  action,
}: {
  stand?: TaxiStand;
  regions: Region[];
  sources: DataSource[];
  action: (formData: FormData) => void;
}) {
  return (
    <Card className="max-w-2xl">
      <form action={action} className="space-y-5">
        <Field label="Durak adı">
          <Input name="name" defaultValue={stand?.name} required placeholder="Alaçatı Taksi" />
        </Field>
        <Field label="Slug" hint="Boş bırakırsan addan üretilir.">
          <Input name="slug" defaultValue={stand?.slug} />
        </Field>
        <div className="grid grid-cols-2 gap-4">
          <Field label="Telefon">
            <Input name="phone" defaultValue={stand?.phone} required placeholder="0232 000 00 00" />
          </Field>
          <Field label="İkinci telefon">
            <Input name="secondary_phone" defaultValue={stand?.secondary_phone ?? ""} />
          </Field>
        </div>
        <Field label="Bölge">
          <Select name="region_id" defaultValue={stand?.region_id ?? ""}>
            <option value="">— Seçilmedi —</option>
            {regions.map((r) => (
              <option key={r.id} value={r.id}>
                {r.name}
              </option>
            ))}
          </Select>
        </Field>
        <Field label="Adres">
          <Input name="address" defaultValue={stand?.address ?? ""} />
        </Field>
        <Field label="Çalışma saatleri">
          <Input name="working_hours" defaultValue={stand?.working_hours ?? ""} placeholder="07:00 – 02:00" />
        </Field>
        <div className="grid grid-cols-2 gap-4">
          <Field label="Enlem">
            <Input name="latitude" defaultValue={stand?.latitude ?? ""} />
          </Field>
          <Field label="Boylam">
            <Input name="longitude" defaultValue={stand?.longitude ?? ""} />
          </Field>
        </div>
        <Field label="Açıklama">
          <Textarea name="description" defaultValue={stand?.description ?? ""} />
        </Field>
        <div className="grid grid-cols-2 gap-4">
          <Field label="Kaynak">
            <Select name="source_id" defaultValue={stand?.source_id ?? ""}>
              <option value="">— Seçilmedi —</option>
              {sources.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name}
                </option>
              ))}
            </Select>
          </Field>
          <Field label="İzin durumu">
            <Select name="permission_status" defaultValue={stand?.permission_status ?? "pending"}>
              {permissionOptions.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </Select>
          </Field>
        </div>
        <div className="flex gap-6">
          <label className="flex items-center gap-2 text-sm text-foam">
            <input type="checkbox" name="is_featured" defaultChecked={stand?.is_featured ?? false} />
            Öne çıkan
          </label>
          <label className="flex items-center gap-2 text-sm text-foam">
            <input type="checkbox" name="is_active" defaultChecked={stand?.is_active ?? true} />
            Aktif
          </label>
        </div>
        <div className="flex gap-3 pt-2">
          <Button type="submit">{stand ? "Kaydet" : "Ekle"}</Button>
          <LinkButton href="/admin/taxi-stands" variant="secondary">
            Vazgeç
          </LinkButton>
        </div>
      </form>
    </Card>
  );
}
