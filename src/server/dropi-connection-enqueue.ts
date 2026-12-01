"use server";

import { revalidatePath } from "next/cache";
import { dropiAdapter, type DropiEnqueueState } from "@/lib/dropi-provider";
import { assertPanelAccess, hasPermission } from "@/server/panel-auth";
import { placeBlockedDropiQueue } from "@/server/dropi-connection-enqueue-queue";
import { resolveEnqueueOrder } from "@/server/dropi-connection-enqueue-validate";

export async function enqueueDropiSend(_state: DropiEnqueueState, formData: FormData): Promise<DropiEnqueueState> {
  const denied = dropiAdapter.createOrder();
  const access = await assertPanelAccess();
  if (!access) return { error: "Entra al panel para dejar un pedido en la cola.", message: null };
  if (!hasPermission(access, "store_settings")) return { error: "Tu rol no permite dejar pedidos en la cola. No se envió ni se cobró.", message: null };
  const { order, failure } = await resolveEnqueueOrder(formData);
  if (!order) return failure;
  const result = await placeBlockedDropiQueue(order, access.actorName, denied.detail);
  if (result.error) return result;
  for (const path of ["/panel/sincronizacion", "/panel/conexiones"]) revalidatePath(path);
  revalidatePath("/panel/pedidos", "layout");
  return result;
}
