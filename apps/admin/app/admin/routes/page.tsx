import { Badge, EmptyRow, LinkButton, PageHeader, Table, Td, Th } from "@/components/ui";
import { createClient } from "@/lib/supabase/server";
import { transportTypeLabels, type Route } from "@/lib/types";

import { RouteRowActions } from "./row-actions";

type Row = Route & { schedules: { count: number }[]; stops: { count: number }[] };

export default async function RoutesPage() {
  const supabase = await createClient();
  const { data } = await supabase
    .from("routes")
    .select("*, schedules:route_schedules(count), stops:route_stops(count)")
    .order("is_featured", { ascending: false })
    .order("title");
  const routes = (data ?? []) as Row[];

  return (
    <div>
      <PageHeader
        title="Güzergâhlar"
        description="Dolmuş, otobüs ve diğer hatlar."
        action={<LinkButton href="/admin/routes/new">Yeni güzergâh</LinkButton>}
      />
      <Table
        head={
          <tr>
            <Th>Hat</Th>
            <Th>Tip</Th>
            <Th>Durak</Th>
            <Th>Sefer</Th>
            <Th>Durum</Th>
            <Th className="text-right">İşlem</Th>
          </tr>
        }
      >
        {routes.length === 0 ? (
          <EmptyRow colSpan={6} text="Henüz güzergâh yok." />
        ) : (
          routes.map((route) => (
            <tr key={route.id}>
              <Td className="font-medium">{route.title}</Td>
              <Td>{transportTypeLabels[route.transport_type]}</Td>
              <Td className="font-mono">{route.stops[0]?.count ?? 0}</Td>
              <Td className="font-mono">{route.schedules[0]?.count ?? 0}</Td>
              <Td>
                {route.is_active ? <Badge tone="mint">Aktif</Badge> : <Badge tone="sage">Pasif</Badge>}
              </Td>
              <Td className="text-right">
                <div className="flex items-center justify-end gap-2">
                  <LinkButton
                    href={`/admin/routes/${route.id}/edit`}
                    variant="secondary"
                    className="min-h-0 px-3 py-1.5 text-xs"
                  >
                    Düzenle
                  </LinkButton>
                  <RouteRowActions id={route.id} active={route.is_active} />
                </div>
              </Td>
            </tr>
          ))
        )}
      </Table>
    </div>
  );
}
