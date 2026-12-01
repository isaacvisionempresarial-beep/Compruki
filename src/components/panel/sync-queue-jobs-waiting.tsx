"use client";

import type { StoreOrder } from "@/lib/store-order";

export function SyncQueueWaitingList({
  waiting,
  tableReady,
  canEnqueue,
  queueAction,
  queuePending,
}: {
  waiting: StoreOrder[];
  tableReady: boolean;
  canEnqueue: boolean;
  queueAction: (payload: FormData) => void;
  queuePending: boolean;
}) {
  if (waiting.length === 0 || !tableReady) return null;

  return (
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
  );
}