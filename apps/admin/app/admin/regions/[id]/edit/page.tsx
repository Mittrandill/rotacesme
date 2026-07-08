import { notFound } from "next/navigation";

import { PageHeader } from "@/components/ui";
import { createClient } from "@/lib/supabase/server";
import type { Region } from "@/lib/types";

import { updateRegion } from "../../actions";
import { RegionForm } from "../../region-form";

export default async function EditRegionPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const supabase = await createClient();
  const { data } = await supabase.from("regions").select("*").eq("id", id).maybeSingle();
  if (!data) notFound();
  const region = data as Region;

  const action = updateRegion.bind(null, id);

  return (
    <div>
      <PageHeader title={`Düzenle: ${region.name}`} />
      <RegionForm region={region} action={action} />
    </div>
  );
}
