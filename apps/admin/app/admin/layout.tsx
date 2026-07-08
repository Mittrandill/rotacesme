import { redirect } from "next/navigation";

import { Sidebar } from "@/components/sidebar";
import { createClient } from "@/lib/supabase/server";

import { signOut } from "./actions";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  // Admin üyeliği kontrolü — RLS ile korunan admin_users tablosuna kendi satırı.
  const { data: adminRow } = await supabase
    .from("admin_users")
    .select("id")
    .eq("user_id", user.id)
    .maybeSingle();

  if (!adminRow) {
    return (
      <div className="flex min-h-screen items-center justify-center px-6 text-center">
        <div className="max-w-md">
          <h1 className="font-display text-2xl font-semibold text-foam">Yetkin yok</h1>
          <p className="mt-2 text-sm text-sage">
            Bu hesap ({user.email}) yönetici olarak tanımlı değil. Erişim için{" "}
            <code className="text-mint">admin_users</code> tablosuna eklenmen gerekir.
          </p>
          <form action={signOut} className="mt-6">
            <button
              type="submit"
              className="rounded-full border border-glass-border bg-glass-strong px-5 py-2.5 text-sm font-semibold text-foam"
            >
              Çıkış yap
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen">
      <Sidebar email={user.email ?? ""} signOutAction={signOut} />
      <main className="flex-1 overflow-x-hidden bg-panel px-8 py-8">{children}</main>
    </div>
  );
}
