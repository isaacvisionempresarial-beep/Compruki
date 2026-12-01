"use client";

import type { DropiQueuedJob } from "@/lib/dropi-provider";

export function SyncQueueJobsListItemBlocked({
  job,
  tableReady,
  noticeAction,
  noticePending,
}: {
  job: DropiQueuedJob;
  tableReady: boolean;
  noticeAction: (payload: FormData) => void;
  noticePending: boolean;
}) {
  return (
    <li className="flex items-start justify-between gap-3 py-2">
      <span>
        <span className="font-semibold">{job.orderNumber}</span>
        <span className="mt-0.5 block text-xs leading-5 text-muted">{job.detail}</span>
      </span>
      {tableReady ? (
        <form action={noticeAction} className="contents">
          <input type="hidden" name="orderId" value={job.orderId} />
          <nav aria-label="Línea" className="flex flex-wrap items-center gap-2">
            <span className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Línea</span>
            <button
              type="submit"
              title="No lo envía a Dropi ni avisa al cliente."
              disabled={noticePending}
              className={`inline-flex h-9 shrink-0 items-center justify-center rounded-[10px] border border-line bg-card px-3 text-sm font-semibold text-ink hover:bg-canvas ${
                noticePending ? "cursor-wait opacity-70" : ""
              }`}
            >
              {noticePending ? "Anotando…" : "Dejar aviso"}
            </button>
          </nav>
        </form>
      ) : null}
    </li>
  );
}