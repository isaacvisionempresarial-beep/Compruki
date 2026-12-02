import { validateDelivery, type DeliveryDraft } from "@/lib/store-order";
import { readOrders, writeOrders } from "@/server/order-store-io";
import { deliveryCorrection } from "@/server/order-store-customer-delivery-apply";

export async function correctDeliveryByCustomer(id: string, token: string, input: DeliveryDraft) {
  const orders = await readOrders(), current = orders.find((order) => order.id === id);
  if (!current || !token || current.viewToken !== token) return { error: "No encontré ese pedido.", order: null };
  if (current.status !== "pendiente_confirmacion") return { error: "La tienda ya está atendiendo este pedido. Para cambiar la entrega, escríbele.", order: null };
  const checked = validateDelivery(input);
  if (checked.error || !checked.value) return { error: checked.error ?? "Revisa los datos de entrega.", order: null };
  const order = deliveryCorrection(current, checked.value);
  if (order === current) return { error: null, order };
  await writeOrders(orders.map((item) => (item.id === id ? order : item)));
  return { error: null, order };
}
