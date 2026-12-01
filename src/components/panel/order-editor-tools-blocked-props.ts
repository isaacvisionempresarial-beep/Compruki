import type { StoreOrder } from "@/lib/store-order";

export type OrderEditorToolsBlockedProps = {
  order: StoreOrder;
  confirmBlocked: string | null;
  resolveBlocked: string | null;
};