import { SyncQueueJobsList, SyncQueueWaitingList } from "@/components/panel/sync-queue-jobs";
import { SyncQueuePanelHead } from "@/components/panel/sync-queue-panel-head";
import { SyncQueuePanelStatus } from "@/components/panel/sync-queue-panel-status";
import type { SyncQueuePanelBodyProps } from "@/components/panel/sync-queue-panel-body-props";

export function SyncQueuePanelBody({ jobs, tableReady, tableDetail, canEnqueue, queueState, queueAction, queuePending, noticeState, noticeAction, noticePending, waiting, blockedJobs, noticeJobs, reconciledJobs }: SyncQueuePanelBodyProps) {
  return (
    <section className="elevate-1 mt-5 rounded-[14px] border border-line bg-card px-3 py-3" aria-labelledby="cola-dropi">
      <SyncQueuePanelHead blocked={blockedJobs.length} notices={noticeJobs.length} reconciled={reconciledJobs.length} tableReady={tableReady} tableDetail={tableDetail} />
      <SyncQueuePanelStatus queueState={queueState} noticeState={noticeState} />
      <SyncQueueJobsList jobs={jobs} blockedJobs={blockedJobs} noticeJobs={noticeJobs} reconciledJobs={reconciledJobs} tableReady={tableReady} noticeAction={noticeAction} noticePending={noticePending} />
      <SyncQueueWaitingList waiting={waiting} tableReady={tableReady} canEnqueue={canEnqueue} queueAction={queueAction} queuePending={queuePending} />
    </section>
  );
}
