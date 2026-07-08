import { Button, Card, Field, Input, LinkButton, Textarea } from "@/components/ui";
import type { Region } from "@/lib/types";

export function RegionForm({
  region,
  action,
}: {
  region?: Region;
  action: (formData: FormData) => void;
}) {
  return (
    <Card className="max-w-2xl">
      <form action={action} className="space-y-5">
        <Field label="Bölge adı">
          <Input name="name" defaultValue={region?.name} required placeholder="Alaçatı" />
        </Field>
        <Field label="Slug" hint="Boş bırakırsan addan otomatik üretilir.">
          <Input name="slug" defaultValue={region?.slug} placeholder="alacati" />
        </Field>
        <Field label="Açıklama">
          <Textarea name="description" defaultValue={region?.description ?? ""} />
        </Field>
        <div className="grid grid-cols-2 gap-4">
          <Field label="Enlem">
            <Input name="latitude" defaultValue={region?.latitude ?? ""} placeholder="38.2822" />
          </Field>
          <Field label="Boylam">
            <Input name="longitude" defaultValue={region?.longitude ?? ""} placeholder="26.3752" />
          </Field>
        </div>
        <Field label="Sıralama">
          <Input
            name="sort_order"
            type="number"
            defaultValue={region?.sort_order ?? 0}
          />
        </Field>
        <div className="flex gap-6">
          <label className="flex items-center gap-2 text-sm text-foam">
            <input type="checkbox" name="is_popular" defaultChecked={region?.is_popular ?? false} />
            Popüler
          </label>
          <label className="flex items-center gap-2 text-sm text-foam">
            <input type="checkbox" name="is_active" defaultChecked={region?.is_active ?? true} />
            Aktif
          </label>
        </div>
        <div className="flex gap-3 pt-2">
          <Button type="submit">{region ? "Kaydet" : "Ekle"}</Button>
          <LinkButton href="/admin/regions" variant="secondary">
            Vazgeç
          </LinkButton>
        </div>
      </form>
    </Card>
  );
}
