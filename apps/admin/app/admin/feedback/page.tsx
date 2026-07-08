import Link from "next/link";

import { Badge, EmptyRow, PageHeader, Table, Td, Th } from "@/components/ui";
import { createClient } from "@/lib/supabase/server";
import { feedbackStatusLabels, feedbackTypeLabels, type FeedbackReport } from "@/lib/types";

const statusTone: Record<FeedbackReport["status"], "mint" | "amber" | "sage" | "coral"> = {
  new: "mint",
  reviewing: "amber",
  resolved: "sage",
  rejected: "coral",
};

export default async function FeedbackPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string }>;
}) {
  const { status } = await searchParams;
  const supabase = await createClient();
  let query = supabase.from("feedback_reports").select("*").order("created_at", { ascending: false });
  if (status && status !== "all") query = query.eq("status", status);
  const { data } = await query;
  const reports = (data ?? []) as FeedbackReport[];

  const filters = [
    { value: "all", label: "Tümü" },
    { value: "new", label: "Yeni" },
    { value: "reviewing", label: "İnceleniyor" },
    { value: "resolved", label: "Çözüldü" },
    { value: "rejected", label: "Reddedildi" },
  ];
  const active = status ?? "all";

  return (
    <div>
      <PageHeader title="Geri Bildirimler" description="Kullanıcılardan gelen hata bildirimleri." />

      <div className="mb-4 flex flex-wrap gap-2">
        {filters.map((f) => (
          <Link
            key={f.value}
            href={f.value === "all" ? "/admin/feedback" : `/admin/feedback?status=${f.value}`}
            className={`rounded-full border px-4 py-1.5 text-sm ${
              active === f.value
                ? "border-mint bg-mint-dim text-mint"
                : "border-glass-border bg-glass text-sage hover:text-foam"
            }`}
          >
            {f.label}
          </Link>
        ))}
      </div>

      <Table
        head={
          <tr>
            <Th>Tür</Th>
            <Th>Mesaj</Th>
            <Th>Durum</Th>
            <Th>Tarih</Th>
            <Th className="text-right">İşlem</Th>
          </tr>
        }
      >
        {reports.length === 0 ? (
          <EmptyRow colSpan={5} text="Bu filtrede bildirim yok." />
        ) : (
          reports.map((report) => (
            <tr key={report.id}>
              <Td className="font-medium">{feedbackTypeLabels[report.report_type]}</Td>
              <Td className="max-w-[280px] truncate text-sage">{report.message}</Td>
              <Td>
                <Badge tone={statusTone[report.status]}>{feedbackStatusLabels[report.status]}</Badge>
              </Td>
              <Td className="font-mono text-xs text-sage">
                {new Date(report.created_at).toLocaleDateString("tr-TR")}
              </Td>
              <Td className="text-right">
                <Link
                  href={`/admin/feedback/${report.id}`}
                  className="text-sm font-semibold text-mint hover:underline"
                >
                  Aç
                </Link>
              </Td>
            </tr>
          ))
        )}
      </Table>
    </div>
  );
}
