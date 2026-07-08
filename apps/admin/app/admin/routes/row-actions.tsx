"use client";

import { useTransition } from "react";

import { toggleRouteActive, verifyRoute } from "./actions";

export function RouteRowActions({ id, active }: { id: string; active: boolean }) {
  const [pending, startTransition] = useTransition();
  const btn =
    "min-h-0 rounded-full border border-glass-border bg-glass-strong px-3 py-1.5 text-xs font-semibold text-foam disabled:opacity-60";
  return (
    <div className="flex justify-end gap-2">
      <button
        type="button"
        disabled={pending}
        onClick={() => startTransition(() => verifyRoute(id))}
        className={btn}
      >
        Doğrulandı
      </button>
      <button
        type="button"
        disabled={pending}
        onClick={() => startTransition(() => toggleRouteActive(id, !active))}
        className={btn}
      >
        {active ? "Pasifleştir" : "Aktifleştir"}
      </button>
    </div>
  );
}
