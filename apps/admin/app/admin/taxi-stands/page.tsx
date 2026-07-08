import { Badge, EmptyRow, LinkButton, PageHeader, Table, Td, Th } from "@/components/ui";
import { createClient } from "@/lib/supabase/server";
import { permissionStatusLabels, type TaxiStand } from "@/lib/types";

import { RowActions } from "./row-actions";

type Row = TaxiStand & { region: { name: string } | null };

export default async function TaxiStandsPage() {
  const supabase = await createClient();
  const { data } = await supabase
    .from("taxi_stands")
    .select("*, region:regions(name)")
    .order("name");
  const stands = (data ?? []) as Row[];

  return (
    <div>
      <PageHeader
        title="Taksi Durakları"
        description="Durak bilgileri ve iletişim."
        action={<LinkButton href="/admin/taxi-stands/new">Yeni durak</LinkButton>}
      />
      <Table
        head={
          <tr>
            <Th>Ad</Th>
            <Th>Bölge</Th>
            <Th>Telefon</Th>
            <Th>İzin</Th>
            <Th>Durum</Th>
            <Th className="text-right">İşlem</Th>
          </tr>
        }
      >
        {stands.length === 0 ? (
          <EmptyRow colSpan={6} text="Henüz taksi durağı yok." />
        ) : (
          stands.map((stand) => (
            <tr key={stand.id}>
              <Td className="font-medium">{stand.name}</Td>
              <Td className="text-sage">{stand.region?.name ?? "—"}</Td>
              <Td className="font-mono">{stand.phone}</Td>
              <Td>
                <Badge tone={stand.permission_status === "verified" ? "mint" : "sage"}>
                  {permissionStatusLabels[stand.permission_status]}
                </Badge>
              </Td>
              <Td>
                {stand.is_active ? <Badge tone="mint">Aktif</Badge> : <Badge tone="sage">Pasif</Badge>}
              </Td>
              <Td className="text-right">
                <div className="flex items-center justify-end gap-2">
                  <LinkButton
                    href={`/admin/taxi-stands/${stand.id}/edit`}
                    variant="secondary"
                    className="min-h-0 px-3 py-1.5 text-xs"
                  >
                    Düzenle
                  </LinkButton>
                  <RowActions id={stand.id} active={stand.is_active} />
                </div>
              </Td>
            </tr>
          ))
        )}
      </Table>
    </div>
  );
}
