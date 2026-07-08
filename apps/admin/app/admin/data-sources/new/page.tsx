import { PageHeader } from "@/components/ui";

import { createDataSource } from "../actions";
import { SourceForm } from "../source-form";

export default function NewDataSourcePage() {
  return (
    <div>
      <PageHeader title="Yeni kaynak" />
      <SourceForm action={createDataSource} />
    </div>
  );
}
