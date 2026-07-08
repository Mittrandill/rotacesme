import { notFound } from "next/navigation";

import { PageHeader } from "@/components/ui";
import { createClient } from "@/lib/supabase/server";
import type { DataSource, Region, TaxiStand } from "@/lib/types";

import { updateTaxiStand } from "../../actions";
import { TaxiForm } from "../../taxi-form";

export default async function EditTaxiStandPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const supabase = await createClient();
  const [{ data: standData }, { data: regions }, { data: sources }] = await Promise.all([
    supabase.from("taxi_stands").select("*").eq("id", id).maybeSingle(),
    supabase.from("regions").select("*").order("sort_order"),
    supabase.from("data_sources").select("*").order("name"),
  ]);
  if (!standData) notFound();

  const action = updateTaxiStand.bind(null, id);

  return (
    <div>
      <PageHeader title={`Düzenle: ${(standData as TaxiStand).name}`} />
      <TaxiForm
        stand={standData as TaxiStand}
        regions={(regions ?? []) as Region[]}
        sources={(sources ?? []) as DataSource[]}
        action={action}
      />
    </div>
  );
}
