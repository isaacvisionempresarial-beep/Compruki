import { applyOrderAction, validateCustomerReason } from "@/lib/store-order";
import { readOrders, writeOrders } from "@/server/order-store-io";
import { buildCancelledByCustomer } from "@/server/order-store-customer-cancel-build";
export async function cancelOrderByCustomer(id: string, token: string, rawReason: string) {
  const orders = await readOrders(); const current = orders.find((order) => order.id === id);
  if (!current || !token || current.viewToken !== token) return { error: "No encontré ese pedido.", order: null };
  if (current.status !== "pendiente_confirmacion") return { error: "Este pedido ya lo está atendiendo la tienda. Para cancelarlo, escríbele.", order: null };
  const checked = validateCustomerReason(rawReason);
  if (checked.error || !checked.value) return { error: rawReason.trim() ? "El motivo puede tener hasta 160 caracteres." : "Escribe por qué lo cancelas, hasta 160 caracteres.", order: null };
  const result = applyOrderAction(current, "cancelar");
  if (result.error || !result.order) return { error: result.error ?? "No se pudo cancelar el pedido.", order: null };
  const order = buildCancelledByCustomer(current, result.order, checked.value);
  await writeOrders(orders.map((item) => (item.id === id ? order : item))); return { error: null, order };
}
