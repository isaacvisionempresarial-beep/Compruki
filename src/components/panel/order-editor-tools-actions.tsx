import {
  moneyStatusAction,
} from "@/components/panel/order-panel-forms";
import {
  actionsFor,
  type SizeGuide,
  type StoreOrder,
} from "@/lib/store-order";
import { OrderEditorToolsActionsReason } from "@/components/panel/order-editor-tools-actions-reason";
import { OrderEditorToolsActionsSimple } from "@/components/panel/order-editor-tools-actions-simple";

type ActionFn = (payload: FormData) => void;

export function OrderEditorToolsActions({
  order,
  sizeGuides,
  canManageOrderMoney,
  action,
  pending,
  error,
}: {
  order: StoreOrder;
  sizeGuides: SizeGuide[];
  canManageOrderMoney: boolean;
  action: ActionFn;
  pending: boolean;
  error: string | null;
}) {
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
      <p className="mt-2 text-xs leading-5 text-muted">
        Estas herramientas no cambian el total guardado ni el precio de las líneas. No cobran en esta pantalla.
        {actions.some((item) => item.id === "entregar")
          ? " Marcar entregado no anota el cobro ni la utilidad realizada."
          : ""}
      </p>
      {!canManageOrderMoney && actions.some((item) => moneyStatusAction(item.id)) ? (
        <p className="mt-2 text-sm leading-5 text-muted">
          Solo el propietario marca o quita el cobro. No cobra en esta pantalla.
        </p>
      ) : null}
    </>
  );
}
