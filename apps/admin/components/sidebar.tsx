"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { cx } from "@/components/ui";

const nav = [
  { href: "/admin", label: "Panel", exact: true },
  { href: "/admin/regions", label: "Bölgeler" },
  { href: "/admin/routes", label: "Güzergâhlar" },
  { href: "/admin/taxi-stands", label: "Taksi Durakları" },
  { href: "/admin/data-sources", label: "Veri Kaynakları" },
  { href: "/admin/feedback", label: "Geri Bildirimler" },
  { href: "/admin/settings", label: "Ayarlar" },
];

export function Sidebar({ email, signOutAction }: { email: string; signOutAction: () => void }) {
  const pathname = usePathname();

  return (
    <aside className="flex w-60 shrink-0 flex-col border-r border-glass-border bg-abyss px-4 py-6">
      <div className="mb-8 flex items-center gap-3 px-2">
        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-mint-dim">
          <span className="font-display text-lg font-bold text-mint">Ç</span>
        </div>
        <div>
          <p className="font-display text-sm font-semibold text-foam">Çeşme Rota</p>
          <p className="text-xs text-sage">Yönetim</p>
        </div>
      </div>

      <nav className="flex flex-1 flex-col gap-1">
        {nav.map((item) => {
          const active = item.exact
            ? pathname === item.href
            : pathname.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cx(
                "rounded-xl px-3 py-2.5 text-sm font-medium transition-colors",
                active
                  ? "bg-mint-dim text-mint"
                  : "text-sage hover:bg-glass hover:text-foam",
              )}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="mt-6 border-t border-glass-border pt-4">
        <p className="truncate px-3 text-xs text-sage" title={email}>
          {email}
        </p>
        <form action={signOutAction}>
          <button
            type="submit"
            className="mt-2 w-full rounded-xl px-3 py-2 text-left text-sm text-sage hover:bg-glass hover:text-foam"
          >
            Çıkış yap
          </button>
        </form>
      </div>
    </aside>
  );
}
