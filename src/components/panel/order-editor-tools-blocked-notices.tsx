import { OrderEditorToolsBlockedNoticesBody } from "@/components/panel/order-editor-tools-blocked-notices-body";
import type { StoreOrder } from "@/lib/store-order";

export function OrderEditorToolsBlockedNotices({
  order,
  confirmBlocked,
  resolveBlocked,
}: {
  order: StoreOrder;
  confirmBlocked: string | null;
  resolveBlocked: string | null;
}) {
  return (
    <OrderEditorToolsBlockedNoticesBody
      order={order}
      confirmBlocked={confirmBlocked}
      resolveBlocked={resolveBlocked}
    />
  );
}
