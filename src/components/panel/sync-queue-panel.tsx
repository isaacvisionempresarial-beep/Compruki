"use client";

import { useActionState } from "react";
import type { DropiEnqueueState, DropiQueuedJob } from "@/lib/dropi-provider";
import { awaitsDropiNumber, type StoreOrder } from "@/lib/store-order";
import { enqueueDropiSend, recordOperationalNotice } from "@/server/dropi-connection";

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
      {jobs.length === 0 ? (
        <div className="elevate-1 mt-2 rounded-[14px] border border-line bg-card px-3 py-2">
          <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Vacío</p>
          <p className="mt-0.5 text-sm text-muted">Todavía no hay pedidos en la cola.</p>
        </div>
      ) : (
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
      )}
      {waiting.length > 0 && tableReady ? (
        <ul className="mt-2 space-y-2">
          {waiting.map((order) => (
            <li key={order.id} className="flex items-center justify-between gap-3 text-sm">
              <span className="font-semibold">{order.number}</span>
              {canEnqueue ? (
                <form action={queueAction} className="contents">
                  <input type="hidden" name="orderId" value={order.id} />
                  <nav aria-label="Línea" className="flex flex-wrap items-center gap-2">
                    <span className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Línea</span>
                    <button
                      type="submit"
                      title="Dejarlo en cola no lo envía a Dropi ni cobra. El total guardado no cambia."
                      disabled={queuePending}
                      className={`inline-flex h-9 items-center justify-center rounded-[10px] border border-line bg-card px-3 text-sm font-semibold text-ink hover:bg-canvas ${
                        queuePending ? "cursor-wait opacity-70" : ""
                      }`}
                    >
                      {queuePending ? "Dejando…" : "Dejar en cola"}
                    </button>
                  </nav>
                </form>
              ) : (
                <span className="text-xs text-muted">Lo deja el propietario.</span>
              )}
            </li>
          ))}
        </ul>
      ) : null}
    </section>
  );
}