"use client";

import type { DropiQueuedJob } from "@/lib/dropi-provider";

export function SyncQueueJobsList({
  jobs,
  blockedJobs,
  noticeJobs,
  reconciledJobs,
  tableReady,
  noticeAction,
  noticePending,
}: {
  jobs: DropiQueuedJob[];
  blockedJobs: DropiQueuedJob[];
  noticeJobs: DropiQueuedJob[];
  reconciledJobs: DropiQueuedJob[];
  tableReady: boolean;
  noticeAction: (payload: FormData) => void;
  noticePending: boolean;
}) {
  if (jobs.length === 0) {
    return (
      <div className="elevate-1 mt-2 rounded-[14px] border border-line bg-card px-3 py-2">
        <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Vacío</p>
        <p className="mt-0.5 text-sm text-muted">Todavía no hay pedidos en la cola.</p>
      </div>
    );
  }

  return (
    <ul className="mt-2 divide-y divide-line text-sm">
      {blockedJobs.map((job) => (
        <li key={job.orderId} className="flex items-start justify-between gap-3 py-2">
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
      ))}
      {noticeJobs.map((job) => (
        <li key={job.orderId} className="py-2">
          <span className="font-semibold">{job.orderNumber}</span>
          <span className="mt-0.5 block text-xs leading-5 text-muted">{job.detail}</span>
        </li>
      ))}
      {reconciledJobs.map((job) => (
        <li key={job.orderId} className="py-2">
          <span className="font-semibold">{job.orderNumber}</span>
          <span className="mt-0.5 block text-xs leading-5 text-muted">{job.detail}</span>
        </li>
      ))}
    </ul>
  );
}