import type { StoreOrder } from "@/lib/store-order";
import { moneyNoteNoMargin } from "@/components/panel/order-panel-shared-money-note-no-margin";
import { moneyNoteDelivered, moneyNoteStatusLead } from "@/components/panel/order-panel-shared-money-note-status";

export function moneyNote(order: StoreOrder, margin: number | null) {
  const statusLead = moneyNoteStatusLead(order, margin);
  if (statusLead) return statusLead;
  if (margin === null) return moneyNoteNoMargin(order);
  return moneyNoteDelivered(order, margin);
}
