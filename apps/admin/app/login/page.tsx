"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

import { Button, Card, Field, Input } from "@/components/ui";
import { createClient } from "@/lib/supabase/client";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    const supabase = createClient();
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) {
      setError("Giriş yapılamadı. E-posta veya şifreni kontrol et.");
      setLoading(false);
      return;
    }
    router.replace("/admin");
    router.refresh();
  }

  return (
    <div className="relative flex min-h-screen items-center justify-center px-6">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-64 opacity-60"
        style={{
          background: "linear-gradient(to bottom, var(--color-deepsea), transparent)",
        }}
      />
      <div className="relative w-full max-w-sm">
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-mint-dim">
            <span className="font-display text-2xl font-bold text-mint">Ç</span>
          </div>
          <h1 className="font-display text-2xl font-bold text-foam">Çeşme Rota</h1>
          <p className="mt-1 text-sm text-sage">Yönetim paneli</p>
        </div>

        <Card>
          <form onSubmit={handleSubmit} className="space-y-4">
            <Field label="E-posta">
              <Input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="email"
                required
                placeholder="admin@ornek.com"
              />
            </Field>
            <Field label="Şifre">
              <Input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="current-password"
                required
                placeholder="••••••••"
              />
            </Field>
            {error ? <p className="text-sm text-coral">{error}</p> : null}
            <Button type="submit" disabled={loading} className="w-full">
              {loading ? "Giriş yapılıyor…" : "Giriş yap"}
            </Button>
          </form>
        </Card>
      </div>
    </div>
  );
}
