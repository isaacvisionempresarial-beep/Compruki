import { revalidatePath } from "next/cache";
import { dropiAdapter, type DropiEnqueueState } from "@/lib/dropi-provider";
import { placeBlockedDropiQueue } from "@/server/dropi-connection-enqueue-queue";
import { resolveEnqueueOrder } from "@/server/dropi-connection-enqueue-validate";

export async function enqueueDropiForActor(formData: FormData, actorName: string): Promise<DropiEnqueueState> {
  const denied = dropiAdapter.createOrder();
  const { order, failure } = await resolveEnqueueOrder(formData);
  if (!order) return failure;
  const result = await placeBlockedDropiQueue(order, actorName, denied.detail);
  if (!result.error) { for (const path of ["/panel/sincronizacion", "/panel/conexiones"]) revalidatePath(path); revalidatePath("/panel/pedidos", "layout"); }
  return result;
}
