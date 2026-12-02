import type { LineEdit } from "@/lib/store-order";
import { readOrders } from "@/server/order-store-io";
import { checkOrderLineEdits } from "@/server/order-store-panel-lines-save-check";
import { commitOrderLines } from "@/server/order-store-panel-lines-save-commit";

export async function saveOrderLines(id: string, drafts: LineEdit[], actorName: string, options?: { restrictMoney?: boolean }) {
  const orders = await readOrders(), current = orders.find((order) => order.id === id);
  if (!current) return { error: "No encontré ese pedido.", order: null };
  const checked = await checkOrderLineEdits(current, drafts, options?.restrictMoney);
  if (checked.error || !checked.lines) return { error: checked.error ?? "Revisa las cantidades.", order: null };
  return commitOrderLines(orders, current, checked.lines, drafts, actorName);
}
