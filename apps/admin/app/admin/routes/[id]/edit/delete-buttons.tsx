"use client";

import { useTransition } from "react";

import { deleteSchedule, deleteStop } from "../../actions";

const btn =
  "min-h-0 rounded-full border border-coral/40 bg-coral/10 px-2.5 py-1 text-xs font-semibold text-coral disabled:opacity-60";

export function DeleteStopButton({ routeId, stopId }: { routeId: string; stopId: string }) {
  const [pending, start] = useTransition();
  return (
    <button
      type="button"
      disabled={pending}
      onClick={() => start(() => deleteStop(routeId, stopId))}
      className={btn}
    >
      Sil
    </button>
  );
}

export function DeleteScheduleButton({
  routeId,
  scheduleId,
}: {
  routeId: string;
  scheduleId: string;
}) {
  const [pending, start] = useTransition();
  return (
    <button
      type="button"
      disabled={pending}
      onClick={() => start(() => deleteSchedule(routeId, scheduleId))}
      className={btn}
    >
      Sil
    </button>
  );
}
