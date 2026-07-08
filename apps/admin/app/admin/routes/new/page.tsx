import { PageHeader } from "@/components/ui";
import { createClient } from "@/lib/supabase/server";
import type { DataSource, Region } from "@/lib/types";

import { createRoute } from "../actions";
import { RouteForm } from "../route-form";

export default async function NewRoutePage() {
  const supabase = await createClient();
  const [{ data: regions }, { data: sources }] = await Promise.all([
    supabase.from("regions").select("*").order("sort_order"),
    supabase.from("data_sources").select("*").order("name"),
  ]);

  return (
    <div>
      <PageHeader
        title="Yeni güzergâh"
        description="Oluşturduktan sonra durak ve sefer saatlerini ekleyebilirsin."
      />
      <RouteForm
        regions={(regions ?? []) as Region[]}
        sources={(sources ?? []) as DataSource[]}
        action={createRoute}
      />
    </div>
  );
}
