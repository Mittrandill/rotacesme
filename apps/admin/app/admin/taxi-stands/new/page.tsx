import { PageHeader } from "@/components/ui";
import { createClient } from "@/lib/supabase/server";
import type { DataSource, Region } from "@/lib/types";

import { createTaxiStand } from "../actions";
import { TaxiForm } from "../taxi-form";

export default async function NewTaxiStandPage() {
  const supabase = await createClient();
  const [{ data: regions }, { data: sources }] = await Promise.all([
    supabase.from("regions").select("*").order("sort_order"),
    supabase.from("data_sources").select("*").order("name"),
  ]);

  return (
    <div>
      <PageHeader title="Yeni taksi durağı" />
      <TaxiForm
        regions={(regions ?? []) as Region[]}
        sources={(sources ?? []) as DataSource[]}
        action={createTaxiStand}
      />
    </div>
  );
}
