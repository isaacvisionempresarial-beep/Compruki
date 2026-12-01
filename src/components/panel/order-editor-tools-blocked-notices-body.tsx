import { OrderEditorToolsBlockedConfirm } from "@/components/panel/order-editor-tools-blocked-confirm";
import { OrderEditorToolsBlockedPrepare } from "@/components/panel/order-editor-tools-blocked-prepare";
import { OrderEditorToolsBlockedResolve } from "@/components/panel/order-editor-tools-blocked-resolve";
import type { StoreOrder } from "@/lib/store-order";

export function OrderEditorToolsBlockedNoticesBody({
  order,
  confirmBlocked,
  resolveBlocked,
}: {
  order: StoreOrder;
  confirmBlocked: string | null;
  resolveBlocked: string | null;
}) {
  return (
    <>
      <OrderEditorToolsBlockedConfirm order={order} confirmBlocked={confirmBlocked} />
      <OrderEditorToolsBlockedPrepare order={order} />
      <OrderEditorToolsBlockedResolve order={order} resolveBlocked={resolveBlocked} />
    </>
  );
}
