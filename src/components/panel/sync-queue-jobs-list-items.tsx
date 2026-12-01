"use client";

import type { DropiQueuedJob } from "@/lib/dropi-provider";
import { SyncQueueJobsListItemBlocked } from "@/components/panel/sync-queue-jobs-list-item-blocked";

export function SyncQueueJobsListItems({
  blockedJobs,
  noticeJobs,
  reconciledJobs,
  tableReady,
  noticeAction,
  noticePending,
}: {
  blockedJobs: DropiQueuedJob[];
  noticeJobs: DropiQueuedJob[];
  reconciledJobs: DropiQueuedJob[];
  tableReady: boolean;
  noticeAction: (payload: FormData) => void;
  noticePending: boolean;
}) {
  return (
    <ul className="mt-2 divide-y divide-line text-sm">
      {blockedJobs.map((job) => (
        <SyncQueueJobsListItemBlocked
          key={job.orderId}
          job={job}
          tableReady={tableReady}
          noticeAction={noticeAction}
          noticePending={noticePending}
        />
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