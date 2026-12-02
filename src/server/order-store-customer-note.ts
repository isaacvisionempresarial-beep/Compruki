import { validateBuyerNote } from "@/lib/store-order";
import { readOrders, writeOrders } from "@/server/order-store-io";
import { buildBuyerNoteOrder } from "@/server/order-store-customer-note-build";
export async function saveBuyerNoteByCustomer(id: string, token: string, raw: string) {
  const orders = await readOrders(), current = orders.find((order) => order.id === id);
  if (!current || !token || current.viewToken !== token) return { error: "No encontré ese pedido.", order: null };
  if (current.status !== "pendiente_confirmacion") return { error: "La tienda ya está atendiendo este pedido. Para avisarle, escríbele.", order: null };
  const checked = validateBuyerNote(raw);
  if (checked.error || checked.value === null) return { error: checked.error ?? "No se pudo guardar el aviso.", order: null };
  const previous = current.buyerNote?.trim() ?? ""; if (checked.value === previous) return { error: null, order: current };
  const order = buildBuyerNoteOrder(current, checked.value, previous);
  await writeOrders(orders.map((item) => (item.id === id ? order : item))); return { error: null, order };
}
