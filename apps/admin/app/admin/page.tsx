import Link from "next/link";

import { Badge, Card, PageHeader } from "@/components/ui";
import { createClient } from "@/lib/supabase/server";
import { feedbackTypeLabels, type FeedbackReport } from "@/lib/types";

async function count(table: string) {
  const supabase = await createClient();
  const { count } = await supabase.from(table).select("*", { count: "exact", head: true });
  return count ?? 0;
}

export default async function DashboardPage() {
  const supabase = await createClient();

  const [regions, routes, schedules, taxis, newFeedback] = await Promise.all([
    count("regions"),
    count("routes"),
    count("route_schedules"),
    count("taxi_stands"),
    count("feedback_reports"),
  ]);

  const { data: recentFeedback } = await supabase
    .from("feedback_reports")
    .select("*")
    .eq("status", "new")
    .order("created_at", { ascending: false })
    .limit(5);

  const { count: newCount } = await supabase
    .from("feedback_reports")
    .select("*", { count: "exact", head: true })
    .eq("status", "new");

  const stats = [
    { label: "Bölge", value: regions, href: "/admin/regions" },
    { label: "Güzergâh", value: routes, href: "/admin/routes" },
    { label: "Sefer saati", value: schedules, href: "/admin/routes" },
    { label: "Taksi durağı", value: taxis, href: "/admin/taxi-stands" },
    { label: "Toplam bildirim", value: newFeedback, href: "/admin/feedback" },
  ];

  return (
    <div>
      <PageHeader
        title="Panel"
        description="Çeşme Rota ulaşım verilerine genel bakış."
      />

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
        {stats.map((stat) => (
          <Link key={stat.label} href={stat.href}>
            <Card className="transition-colors hover:border-mint/40">
              <p className="font-mono text-3xl text-foam">{stat.value}</p>
              <p className="mt-1 text-sm text-sage">{stat.label}</p>
            </Card>
          </Link>
        ))}
      </div>

      <div className="mt-8">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="font-display text-lg font-semibold text-foam">Yeni geri bildirimler</h2>
          {newCount ? <Badge tone="mint">{newCount} yeni</Badge> : null}
        </div>
        <Card>
          {recentFeedback && recentFeedback.length > 0 ? (
            <ul className="divide-y divide-glass-border">
              {(recentFeedback as FeedbackReport[]).map((item) => (
                <li key={item.id} className="py-3 first:pt-0 last:pb-0">
                  <Link
                    href={`/admin/feedback/${item.id}`}
                    className="flex items-start justify-between gap-4"
                  >
                    <div>
                      <p className="text-sm font-medium text-foam">
                        {feedbackTypeLabels[item.report_type]}
                      </p>
                      <p className="mt-0.5 line-clamp-1 text-sm text-sage">{item.message}</p>
                    </div>
                    <span className="shrink-0 font-mono text-xs text-sage">
                      {new Date(item.created_at).toLocaleDateString("tr-TR")}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="py-6 text-center text-sm text-sage">Yeni bildirim yok.</p>
          )}
        </Card>
      </div>
    </div>
  );
}
