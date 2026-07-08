import Link from "next/link";
import { notFound } from "next/navigation";

import { Button, Card, Field, PageHeader, Select, Textarea } from "@/components/ui";
import { createClient } from "@/lib/supabase/server";
import { feedbackTypeLabels, type FeedbackReport } from "@/lib/types";

import { updateFeedback } from "../actions";

export default async function FeedbackDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const supabase = await createClient();
  const { data } = await supabase.from("feedback_reports").select("*").eq("id", id).maybeSingle();
  if (!data) notFound();
  const report = data as FeedbackReport;

  const action = updateFeedback.bind(null, id);

  return (
    <div>
      <PageHeader
        title={feedbackTypeLabels[report.report_type]}
        description={`Alındı: ${new Date(report.created_at).toLocaleString("tr-TR")}`}
        action={
          <Link href="/admin/feedback" className="text-sm text-sage hover:text-foam">
            ← Listeye dön
          </Link>
        }
      />

      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <h3 className="mb-2 text-sm font-semibold text-foam">Mesaj</h3>
          <p className="whitespace-pre-wrap text-sm text-sage">{report.message}</p>
          {report.contact_info ? (
            <p className="mt-4 text-sm text-sage">
              İletişim: <span className="text-foam">{report.contact_info}</span>
            </p>
          ) : null}
          {report.related_entity_type ? (
            <p className="mt-2 text-xs text-sage">
              İlgili kayıt: {report.related_entity_type} · {report.related_entity_id}
            </p>
          ) : null}
        </Card>

        <Card>
          <h3 className="mb-4 text-sm font-semibold text-foam">Değerlendirme</h3>
          <form action={action} className="space-y-4">
            <Field label="Durum">
              <Select name="status" defaultValue={report.status}>
                <option value="new">Yeni</option>
                <option value="reviewing">İnceleniyor</option>
                <option value="resolved">Çözüldü</option>
                <option value="rejected">Reddedildi</option>
              </Select>
            </Field>
            <Field label="Yönetici notu">
              <Textarea name="admin_note" defaultValue={report.admin_note ?? ""} />
            </Field>
            <Button type="submit">Kaydet</Button>
          </form>
        </Card>
      </div>
    </div>
  );
}
