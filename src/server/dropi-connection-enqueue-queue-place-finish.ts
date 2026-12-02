import type { DropiEnqueueState } from "@/lib/dropi-provider";
import type { createAdminSupabase } from "@/lib/supabase/admin";
import { insertBlockedDropiJob, noteQueuedDropiHistory } from "@/server/dropi-connection-enqueue-insert";
import { dropiQueuePlaceResult } from "@/server/dropi-connection-enqueue-queue-place-result";

export type QueueOrder = { id: string; number: string; idempotencyKey: string };

export async function finishPlaceBlockedDropiQueue(
  supabase: ReturnType<typeof createAdminSupabase>, tenantId: string, order: QueueOrder, idempotencyKey: string, actorName: string, deniedDetail: string, alreadyQueued: boolean,
): Promise<{ state: DropiEnqueueState; alreadyQueued: boolean }> {
  const jobError = await insertBlockedDropiJob(supabase, tenantId, order, idempotencyKey, deniedDetail);
  if (jobError) return { alreadyQueued, state: jobError };
  const historyError = await noteQueuedDropiHistory(order.id, actorName, alreadyQueued);
  if (historyError) return { alreadyQueued, state: historyError };
  return dropiQueuePlaceResult(alreadyQueued);
}
