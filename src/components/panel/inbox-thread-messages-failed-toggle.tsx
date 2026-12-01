"use client";

import type { Dispatch, SetStateAction } from "react";

export function InboxThreadMessagesFailedToggle({
  failedCount,
  showFailed,
  setShowFailed,
}: {
  failedCount: number;
  showFailed: boolean;
  setShowFailed: Dispatch<SetStateAction<boolean>>;
}) {
  if (failedCount <= 0) return null;
  return (
    <button
      type="button"
      className="text-[11px] font-semibold text-muted hover:text-ink"
      onClick={() => setShowFailed((value) => !value)}
    >
      {showFailed ? "Ocultar mensajes fallidos" : `Mostrar ${failedCount} fallido(s)`}
    </button>
  );
}