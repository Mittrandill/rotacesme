import { Badge, EmptyRow, LinkButton, PageHeader, Table, Td, Th } from "@/components/ui";
import { createClient } from "@/lib/supabase/server";
import type { Region } from "@/lib/types";

import { ActiveToggle } from "./active-toggle";

export default async function RegionsPage() {
  const supabase = await createClient();
  const { data } = await supabase.from("regions").select("*").order("sort_order");
  const regions = (data ?? []) as Region[];

  return (
    <div>
      <PageHeader
        title="Bölgeler"
        description="Çeşme ve çevresindeki bölgeler."
        action={<LinkButton href="/admin/regions/new">Yeni bölge</LinkButton>}
      />
      <Table
        head={
          <tr>
            <Th>Ad</Th>
            <Th>Slug</Th>
            <Th>Sıra</Th>
            <Th>Popüler</Th>
            <Th>Durum</Th>
            <Th className="text-right">İşlem</Th>
          </tr>
        }
      >
        {regions.length === 0 ? (
          <EmptyRow colSpan={6} text="Henüz bölge yok." />
        ) : (
          regions.map((region) => (
            <tr key={region.id}>
              <Td className="font-medium">{region.name}</Td>
              <Td className="font-mono text-sage">{region.slug}</Td>
              <Td className="font-mono">{region.sort_order}</Td>
              <Td>{region.is_popular ? <Badge tone="mint">Popüler</Badge> : "—"}</Td>
              <Td>
                {region.is_active ? (
                  <Badge tone="mint">Aktif</Badge>
                ) : (
                  <Badge tone="sage">Pasif</Badge>
                )}
              </Td>
              <Td className="text-right">
                <div className="flex justify-end gap-2">
                  <LinkButton
                    href={`/admin/regions/${region.id}/edit`}
                    variant="secondary"
                    className="min-h-0 px-3 py-1.5 text-xs"
                  >
                    Düzenle
                  </LinkButton>
                  <ActiveToggle id={region.id} active={region.is_active} />
                </div>
              </Td>
            </tr>
          ))
        )}
      </Table>
    </div>
  );
}
