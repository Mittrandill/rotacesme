import { Badge, EmptyRow, LinkButton, PageHeader, Table, Td, Th } from "@/components/ui";
import { createClient } from "@/lib/supabase/server";
import type { DataSource } from "@/lib/types";

const typeLabels: Record<DataSource["source_type"], string> = {
  official: "Resmî",
  open_data: "Açık veri",
  business: "İşletme",
  manual: "Elle",
  other: "Diğer",
};

export default async function DataSourcesPage() {
  const supabase = await createClient();
  const { data } = await supabase.from("data_sources").select("*").order("name");
  const sources = (data ?? []) as DataSource[];

  return (
    <div>
      <PageHeader
        title="Veri Kaynakları"
        description="Bilgilerin derlendiği kaynaklar."
        action={<LinkButton href="/admin/data-sources/new">Yeni kaynak</LinkButton>}
      />
      <Table
        head={
          <tr>
            <Th>Ad</Th>
            <Th>Tür</Th>
            <Th>URL</Th>
            <Th>Durum</Th>
            <Th className="text-right">İşlem</Th>
          </tr>
        }
      >
        {sources.length === 0 ? (
          <EmptyRow colSpan={5} text="Henüz kaynak yok." />
        ) : (
          sources.map((source) => (
            <tr key={source.id}>
              <Td className="font-medium">{source.name}</Td>
              <Td>{typeLabels[source.source_type]}</Td>
              <Td className="max-w-[200px] truncate text-sage">{source.url ?? "—"}</Td>
              <Td>
                {source.is_active ? <Badge tone="mint">Aktif</Badge> : <Badge tone="sage">Pasif</Badge>}
              </Td>
              <Td className="text-right">
                <LinkButton
                  href={`/admin/data-sources/${source.id}/edit`}
                  variant="secondary"
                  className="min-h-0 px-3 py-1.5 text-xs"
                >
                  Düzenle
                </LinkButton>
              </Td>
            </tr>
          ))
        )}
      </Table>
    </div>
  );
}
