import { bogotaNow } from "@/lib/catalog";
import { type StoreOrder } from "@/lib/store-order";
import { keptTotalNote, newHistoryEventId } from "@/server/order-store-io";

export function withNoticeHistory(current: StoreOrder, actorName: string, summary: string, patch: Partial<StoreOrder> = {}): StoreOrder {
  const event = { id: newHistoryEventId(), at: bogotaNow(), actorName, summary: keptTotalNote(summary) };
  return { ...current, ...patch, history: [event, ...current.history] };
}
