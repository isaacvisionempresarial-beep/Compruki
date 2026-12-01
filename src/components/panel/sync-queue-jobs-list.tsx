"use client";

import type { DropiQueuedJob } from "@/lib/dropi-provider";
import { SyncQueueJobsListItems } from "@/components/panel/sync-queue-jobs-list-items";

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
    <SyncQueueJobsListItems
      blockedJobs={blockedJobs}
      noticeJobs={noticeJobs}
      reconciledJobs={reconciledJobs}
      tableReady={tableReady}
      noticeAction={noticeAction}
      noticePending={noticePending}
    />
  );
}
