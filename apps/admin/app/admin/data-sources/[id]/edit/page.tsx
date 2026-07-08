import { notFound } from "next/navigation";

import { PageHeader } from "@/components/ui";
import { createClient } from "@/lib/supabase/server";
import type { DataSource } from "@/lib/types";

import { updateDataSource } from "../../actions";
import { SourceForm } from "../../source-form";

export default async function EditDataSourcePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const supabase = await createClient();
  const { data } = await supabase.from("data_sources").select("*").eq("id", id).maybeSingle();
  if (!data) notFound();
  const source = data as DataSource;
  const action = updateDataSource.bind(null, id);

  return (
    <div>
      <PageHeader title={`Düzenle: ${source.name}`} />
      <SourceForm source={source} action={action} />
    </div>
  );
}
