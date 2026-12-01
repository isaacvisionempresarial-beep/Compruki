"use client";

import type { StoreOrder } from "@/lib/store-order";
import { SyncQueueWaitingEnqueue } from "@/components/panel/sync-queue-jobs-waiting-enqueue";

export function SyncQueueWaitingList({ waiting, tableReady, canEnqueue, queueAction, queuePending }: { waiting: StoreOrder[]; tableReady: boolean; canEnqueue: boolean; queueAction: (payload: FormData) => void; queuePending: boolean }) {
  if (waiting.length === 0 || !tableReady) return null;

  return (
    <ul className="mt-2 space-y-2">
      {waiting.map((order) => (
        <li key={order.id} className="flex items-center justify-between gap-3 text-sm">
          <span className="font-semibold">{order.number}</span>
          {canEnqueue ? <SyncQueueWaitingEnqueue orderId={order.id} queueAction={queueAction} queuePending={queuePending} /> : <span className="text-xs text-muted">Lo deja el propietario.</span>}
        </li>
      ))}
    </ul>
  );
}
