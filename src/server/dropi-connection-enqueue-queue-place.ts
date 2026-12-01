import type { DropiEnqueueState } from "@/lib/dropi-provider";
import {
  insertBlockedDropiJob,
  insertBlockedDropiLink,
  noteQueuedDropiHistory,
} from "@/server/dropi-connection-enqueue-insert";
import { readExistingDropiQueueLink } from "@/server/dropi-connection-enqueue-queue-existing";
import { dropiQueuePlaceResult } from "@/server/dropi-connection-enqueue-queue-place-result";

type QueueOrder = {
  id: string;
  number: string;
  idempotencyKey: string;
};

export async function runPlaceBlockedDropiQueue(
  order: QueueOrder,
  actorName: string,
  deniedDetail: string,
): Promise<{ state: DropiEnqueueState; alreadyQueued: boolean }> {
  const idempotencyKey = `dropi:${order.idempotencyKey}`;
  const existing = await readExistingDropiQueueLink(order.id);
  if (existing.error) return { alreadyQueued: false, state: existing.error };
  if (existing.reconciled) {
    return {
      alreadyQueued: false,
      state: {
        error: null,
        message: "Ya está conciliado a mano. No se crea otro envío. El total guardado no cambió.",
      },
    };
  }

  let alreadyQueued = existing.alreadyQueued;
  if (!alreadyQueued) {
    const linked = await insertBlockedDropiLink(existing.supabase, existing.tenantId, order, idempotencyKey);
    if (linked.error) return { alreadyQueued: false, state: linked.error };
    alreadyQueued = linked.alreadyQueued;
  }

  const jobError = await insertBlockedDropiJob(
    existing.supabase,
    existing.tenantId,
    order,
    idempotencyKey,
    deniedDetail,
  );
  if (jobError) return { alreadyQueued, state: jobError };

  const historyError = await noteQueuedDropiHistory(order.id, actorName, alreadyQueued);
  if (historyError) return { alreadyQueued, state: historyError };

  return dropiQueuePlaceResult(alreadyQueued);
}
