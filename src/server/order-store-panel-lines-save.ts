import { bogotaNow } from "@/lib/catalog";
import { orderTotal, type LineEdit, type StoreOrder } from "@/lib/store-order";
import { newHistoryEventId, readOrders, writeOrders } from "@/server/order-store-io";
import { orderLinesSaveLead } from "@/server/order-store-panel-lines-save-summary";
import { checkOrderLineEdits } from "@/server/order-store-panel-lines-save-check";
import { orderLinesSaveNote } from "@/server/order-store-panel-lines-save-note";
import { orderLinesUnchanged } from "@/server/order-store-panel-lines-save-same";

export async function saveOrderLines(id: string, drafts: LineEdit[], actorName: string, options?: { restrictMoney?: boolean }) {
  const orders = await readOrders();
  const current = orders.find((order) => order.id === id);
  if (!current) return { error: "No encontré ese pedido.", order: null };

  const checked = await checkOrderLineEdits(current, drafts, options?.restrictMoney);
  if (checked.error || !checked.lines) return { error: checked.error ?? "Revisa las cantidades.", order: null };
  const lines = checked.lines;
  if (orderLinesUnchanged(current.lines, lines)) return { error: null, order: current };

  const total = orderTotal(lines);
  const lead = orderLinesSaveLead(current, lines, drafts);
  const order: StoreOrder = {
    ...current,
    lines,
    total,
    history: [
      { id: newHistoryEventId(), at: bogotaNow(), actorName, summary: orderLinesSaveNote(lead, total, current.total) },
      ...current.history,
    ],
  };
  await writeOrders(orders.map((item) => (item.id === id ? order : item)));
  return { error: null, order };
}
