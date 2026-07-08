import { PageHeader } from "@/components/ui";

import { createRegion } from "../actions";
import { RegionForm } from "../region-form";

export default function NewRegionPage() {
  return (
    <div>
      <PageHeader title="Yeni bölge" />
      <RegionForm action={createRegion} />
    </div>
  );
}
