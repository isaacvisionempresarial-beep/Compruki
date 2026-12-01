import { actionsFor } from "@/lib/store-order";
import { OrderEditorToolsActionsFootnotes } from "@/components/panel/order-editor-tools-actions-footnotes";
import { OrderEditorToolsActionsReason } from "@/components/panel/order-editor-tools-actions-reason";
import { OrderEditorToolsActionsSimple } from "@/components/panel/order-editor-tools-actions-simple";
import type { OrderEditorToolsActionsProps } from "@/components/panel/order-editor-tools-actions-props";

export function OrderEditorToolsActions({
  order,
  sizeGuides,
  canManageOrderMoney,
  action,
  pending,
  error,
}: OrderEditorToolsActionsProps) {
  const actions = actionsFor(order, sizeGuides);

  return (
    <>
      <OrderEditorToolsActionsReason
        order={order}
        actions={actions}
        action={action}
        pending={pending}
        error={error}
      />
      <OrderEditorToolsActionsSimple
        order={order}
        actions={actions}
        canManageOrderMoney={canManageOrderMoney}
        action={action}
        pending={pending}
      />
      <OrderEditorToolsActionsFootnotes actions={actions} canManageOrderMoney={canManageOrderMoney} />
    </>
  );
}