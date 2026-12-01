import type { DropiEnqueueState } from "@/lib/dropi-provider";
import { awaitsDropiNumber, isStoreOrderId, type StoreOrder } from "@/lib/store-order";
import { getOrder } from "@/server/order-store";

export async function resolveEnqueueOrder(formData: FormData): Promise<{ order: StoreOrder; failure: null } | { order: null; failure: DropiEnqueueState }> {
  const fail = (error: string) => ({ order: null, failure: { error, message: null } as DropiEnqueueState });
  const orderId = String(formData.get("orderId") ?? "").trim();
  const order = isStoreOrderId(orderId) ? await getOrder(orderId) : null;
  if (!order) return fail("No encontré ese pedido. El total guardado no cambió.");
  if (!awaitsDropiNumber(order)) return fail("Este pedido no se encola. Hace falta confirmarlo y que todavía no tenga número de Dropi. El total guardado no cambió.");
  if (!/^[0-9a-f-]{36}$/i.test(order.idempotencyKey)) return fail("Este pedido no tiene una clave estable. No se encoló.");
  return { order, failure: null };
}
