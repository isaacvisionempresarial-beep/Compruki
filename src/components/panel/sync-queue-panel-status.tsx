import type { DropiEnqueueState } from "@/lib/dropi-provider";

export function SyncQueuePanelStatus({
  queueState,
  noticeState,
}: {
  queueState: DropiEnqueueState;
  noticeState: DropiEnqueueState;
}) {
  return (
    <>
      {queueState.error ? <p className="mt-2 text-sm leading-5 text-warning">{queueState.error}</p> : null}
      {queueState.message ? <p className="mt-2 text-sm leading-5 text-ink">{queueState.message}</p> : null}
      {noticeState.error ? <p className="mt-2 text-sm leading-5 text-warning">{noticeState.error}</p> : null}
      {noticeState.message ? <p className="mt-2 text-sm leading-5 text-ink">{noticeState.message}</p> : null}
    </>
  );
}
