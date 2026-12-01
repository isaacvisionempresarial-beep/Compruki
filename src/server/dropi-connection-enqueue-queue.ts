import type { DropiEnqueueState } from "@/lib/dropi-provider";
import { runPlaceBlockedDropiQueue } from "@/server/dropi-connection-enqueue-queue-place";

type QueueOrder = {
  id: string;
  number: string;
  idempotencyKey: string;
};

export async function placeBlockedDropiQueue(
  order: QueueOrder,
  actorName: string,
  deniedDetail: string,
): Promise<DropiEnqueueState> {
  try {
    const result = await runPlaceBlockedDropiQueue(order, actorName, deniedDetail);
    return result.state;
  } catch {
    return { error: "No se pudo dejar el pedido en la cola. No se envió a Dropi.", message: null };
  }
}
