import type { DropiEnqueueState } from "@/lib/dropi-provider";
import { isStoreOrderId, validateProviderRef } from "@/lib/store-order";
import type { StoreOrder } from "@/lib/store-order-types";
import { getOrder } from "@/server/order-store";

const NOT_FOUND = "No encontré ese pedido. El total guardado no cambió.";

export async function lookupNoticeOrder(
  orderId: string,
): Promise<{ order: StoreOrder; early: null } | { order: null; early: DropiEnqueueState }> {
  if (!isStoreOrderId(orderId)) return { order: null, early: { error: NOT_FOUND, message: null } };
  const order = await getOrder(orderId);
  if (!order) return { order: null, early: { error: NOT_FOUND, message: null } };
  if (validateProviderRef(order.providerRef ?? "").value) {
    return {
      order: null,
      early: { error: null, message: "Ya tiene número anotado. No hace falta un aviso de envío. El total guardado no cambió." },
    };
  }
  return { order, early: null };
}
