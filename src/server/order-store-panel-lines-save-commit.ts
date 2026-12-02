import { bogotaNow } from "@/lib/catalog";
import { orderTotal, type LineEdit, type StoreOrder } from "@/lib/store-order";
import { newHistoryEventId, writeOrders } from "@/server/order-store-io";
import { orderLinesSaveLead } from "@/server/order-store-panel-lines-save-summary";
import { orderLinesSaveNote } from "@/server/order-store-panel-lines-save-note";
import { orderLinesUnchanged } from "@/server/order-store-panel-lines-save-same";

export async function commitOrderLines(orders: StoreOrder[], current: StoreOrder, lines: StoreOrder["lines"], drafts: LineEdit[], actorName: string) {
  if (orderLinesUnchanged(current.lines, lines)) return { error: null, order: current };
  const total = orderTotal(lines), lead = orderLinesSaveLead(current, lines, drafts);
  const event = { id: newHistoryEventId(), at: bogotaNow(), actorName, summary: orderLinesSaveNote(lead, total, current.total) };
  const order: StoreOrder = { ...current, lines, total, history: [event, ...current.history] };
  await writeOrders(orders.map((item) => (item.id === current.id ? order : item)));
  return { error: null, order };
}
