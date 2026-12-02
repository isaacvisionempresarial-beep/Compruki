import { type StoreOrder } from "@/lib/store-order";
import type { initialState } from "@/components/panel/order-panel-shared";
import type { useOrderPanelNotesReasonState } from "@/components/panel/use-order-panel-notes-reason-state";

export type OrderPanelNotesIncidenceReasonBodyProps = {
  order: StoreOrder; reasonState: typeof initialState; reasonPending: boolean; fields: ReturnType<typeof useOrderPanelNotesReasonState>;
};
