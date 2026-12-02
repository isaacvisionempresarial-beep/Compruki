import { readOrders, writeOrders } from "@/server/order-store-io";
import { applyFreightNotes } from "@/server/order-store-panel-costs-freight-notes";
import { freightCheckError, withFreightHistory } from "@/server/order-store-panel-costs-freight-check";
export async function saveFreight(id: string, input: { actualShipping: number | null; returnFreight: number | null; collectionCost: number | null }, actorName: string) {
  const orders = await readOrders(); const current = orders.find((order) => order.id === id);
  if (!current) return { error: "No encontré ese pedido.", order: null };
  const invalid = freightCheckError(current, input);
  if (invalid) return { error: invalid, order: null };
  const { next, notes } = applyFreightNotes(current, input);
  if (notes.length === 0) return { error: null, order: current };
  const order = withFreightHistory(current, next, notes, actorName);
  await writeOrders(orders.map((item) => (item.id === id ? order : item))); return { error: null, order };
}
