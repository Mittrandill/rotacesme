"use client";

import { useTransition } from "react";

import { toggleRegionActive } from "./actions";

export function ActiveToggle({ id, active }: { id: string; active: boolean }) {
  const [pending, startTransition] = useTransition();
  return (
    <button
      type="button"
      disabled={pending}
      onClick={() => startTransition(() => toggleRegionActive(id, !active))}
      className="min-h-0 rounded-full border border-glass-border bg-glass-strong px-3 py-1.5 text-xs font-semibold text-foam disabled:opacity-60"
    >
      {active ? "Pasifleştir" : "Aktifleştir"}
    </button>
  );
}
