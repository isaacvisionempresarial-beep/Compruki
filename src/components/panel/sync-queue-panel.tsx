"use client";

import { useActionState } from "react";
import type { DropiEnqueueState, DropiQueuedJob } from "@/lib/dropi-provider";
import { awaitsDropiNumber, type StoreOrder } from "@/lib/store-order";
import { enqueueDropiSend, recordOperationalNotice } from "@/server/dropi-connection";
import { SyncQueueJobsList, SyncQueueWaitingList } from "@/components/panel/sync-queue-jobs";

const queueInitial: DropiEnqueueState = { error: null, message: null };

export function SyncQueuePanel({
  orders,
  jobs,
  tableReady,
  tableDetail,
  canEnqueue,
}: {
  orders: StoreOrder[];
  jobs: DropiQueuedJob[];
  tableReady: boolean;
  tableDetail: string;
  canEnqueue: boolean;
}) {
  const [queueState, queueAction, queuePending] = useActionState(enqueueDropiSend, queueInitial);
  const [noticeState, noticeAction, noticePending] = useActionState(recordOperationalNotice, queueInitial);
  const queuedIds = new Set(jobs.map((job) => job.orderId));
  const waiting = orders.filter((order) => awaitsDropiNumber(order) && !queuedIds.has(order.id));
  const blockedJobs = jobs.filter((job) => job.status === "bloqueado");
  const noticeJobs = jobs.filter((job) => job.status === "aviso");
  const reconciledJobs = jobs.filter((job) => job.status === "conciliado");

  return (
    <section className="elevate-1 mt-5 rounded-[14px] border border-line bg-card px-3 py-3" aria-labelledby="cola-dropi">
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Cola</p>
      <h2 id="cola-dropi" className="mt-0.5 scroll-mt-24 text-base font-bold">
        Cola de envío ({blockedJobs.length} bloqueados · {noticeJobs.length} avisos · {reconciledJobs.length} conciliados)
      </h2>
      <p className="mt-0.5 text-xs leading-5 text-muted">
        {tableReady
          ? "Dejar un pedido aquí no lo envía a Dropi. Un aviso operativo no se reintenta ni le llega al cliente. Anotar el número lo concilia. El total guardado no cambia."
          : tableDetail}
      </p>
      {queueState.error ? <p className="mt-2 text-sm leading-5 text-warning">{queueState.error}</p> : null}
      {queueState.message ? <p className="mt-2 text-sm leading-5 text-ink">{queueState.message}</p> : null}
      {noticeState.error ? <p className="mt-2 text-sm leading-5 text-warning">{noticeState.error}</p> : null}
      {noticeState.message ? <p className="mt-2 text-sm leading-5 text-ink">{noticeState.message}</p> : null}
      <SyncQueueJobsList
        jobs={jobs}
        blockedJobs={blockedJobs}
        noticeJobs={noticeJobs}
        reconciledJobs={reconciledJobs}
        tableReady={tableReady}
        noticeAction={noticeAction}
        noticePending={noticePending}
      />
      <SyncQueueWaitingList
        waiting={waiting}
        tableReady={tableReady}
        canEnqueue={canEnqueue}
        queueAction={queueAction}
        queuePending={queuePending}
      />
    </section>
  );
}