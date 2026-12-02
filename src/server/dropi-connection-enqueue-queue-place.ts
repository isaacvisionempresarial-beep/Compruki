import type { DropiEnqueueState } from "@/lib/dropi-provider";
import { insertBlockedDropiLink } from "@/server/dropi-connection-enqueue-insert";
import { readExistingDropiQueueLink } from "@/server/dropi-connection-enqueue-queue-existing";
import { finishPlaceBlockedDropiQueue, type QueueOrder } from "@/server/dropi-connection-enqueue-queue-place-finish";

export async function runPlaceBlockedDropiQueue(order: QueueOrder, actorName: string, deniedDetail: string): Promise<{ state: DropiEnqueueState; alreadyQueued: boolean }> {
  const idempotencyKey = `dropi:${order.idempotencyKey}`;
  const existing = await readExistingDropiQueueLink(order.id);
  if (existing.error) return { alreadyQueued: false, state: existing.error };
  if (existing.reconciled) return { alreadyQueued: false, state: { error: null, message: "Ya está conciliado a mano. No se crea otro envío. El total guardado no cambió." } };
  const linked = existing.alreadyQueued ? null : await insertBlockedDropiLink(existing.supabase, existing.tenantId, order, idempotencyKey);
  if (linked?.error) return { alreadyQueued: false, state: linked.error };
  return finishPlaceBlockedDropiQueue(existing.supabase, existing.tenantId, order, idempotencyKey, actorName, deniedDetail, linked ? linked.alreadyQueued : existing.alreadyQueued);
}
