"use client";

import Link from "next/link";
import type { PanelInboxPulseLatest } from "@/components/panel/panel-inbox-alerts-types";

export function PanelInboxAlertsToast({
  toast,
  onDismiss,
}: {
  toast: PanelInboxPulseLatest;
  onDismiss: () => void;
}) {
  return (
    <div className="pointer-events-none fixed inset-x-0 top-14 z-40 flex justify-center px-3 sm:top-16 lg:justify-end lg:pr-8">
      <Link
        href={`/panel/inbox?c=${encodeURIComponent(toast.id)}&f=unread`}
        className="pointer-events-auto elevate-2 flex max-w-md items-start gap-3 rounded-[12px] border border-accent/50 bg-card px-3 py-2.5 shadow-sm"
        onClick={onDismiss}
      >
        <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-full bg-accent/15 text-xs font-bold text-accent-strong">
          WA
        </span>
        <span className="min-w-0">
          <span className="block text-sm font-semibold text-ink">Nuevo · {toast.name}</span>
          <span className="mt-0.5 block truncate text-xs text-muted">{toast.preview}</span>
        </span>
      </Link>
    </div>
  );
}
