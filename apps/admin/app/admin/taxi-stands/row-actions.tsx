"use client";

import { useTransition } from "react";

import { toggleTaxiStandActive, verifyTaxiStand } from "./actions";

export function RowActions({ id, active }: { id: string; active: boolean }) {
  const [pending, startTransition] = useTransition();
  const btn =
    "min-h-0 rounded-full border border-glass-border bg-glass-strong px-3 py-1.5 text-xs font-semibold text-foam disabled:opacity-60";
  return (
    <div className="flex justify-end gap-2">
      <button
        type="button"
        disabled={pending}
        onClick={() => startTransition(() => verifyTaxiStand(id))}
        className={btn}
      >
        Doğrulandı
      </button>
      <button
        type="button"
        disabled={pending}
        onClick={() => startTransition(() => toggleTaxiStandActive(id, !active))}
        className={btn}
      >
        {active ? "Pasifleştir" : "Aktifleştir"}
      </button>
    </div>
  );
}
