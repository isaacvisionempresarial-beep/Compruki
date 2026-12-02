"use client";

import type { DropiQueuedJob } from "@/lib/dropi-provider";
import { SyncQueueJobsListEmpty } from "@/components/panel/sync-queue-jobs-list-empty";
import { SyncQueueJobsListItems } from "@/components/panel/sync-queue-jobs-list-items";

export function SyncQueueJobsList({ jobs, blockedJobs, noticeJobs, reconciledJobs, tableReady, noticeAction, noticePending }: {
  jobs: DropiQueuedJob[]; blockedJobs: DropiQueuedJob[]; noticeJobs: DropiQueuedJob[]; reconciledJobs: DropiQueuedJob[];
  tableReady: boolean; noticeAction: (payload: FormData) => void; noticePending: boolean;
}) {
  if (jobs.length === 0) return <SyncQueueJobsListEmpty />;

  return (
    <SyncQueueJobsListItems blockedJobs={blockedJobs} noticeJobs={noticeJobs} reconciledJobs={reconciledJobs} tableReady={tableReady} noticeAction={noticeAction} noticePending={noticePending} />
  );
}
