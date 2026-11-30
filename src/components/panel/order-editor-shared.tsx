import type { UpdateOrderState } from "@/server/store-actions";

export const orderEditorInitialState: UpdateOrderState = { error: null, orderId: null };
export const orderHistoryGrid = "md:grid-cols-[7rem_9rem_minmax(0,1fr)]";
