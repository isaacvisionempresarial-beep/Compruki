import { moneyStatusAction } from "@/components/panel/order-panel-forms";
import { actionsFor, type StoreOrder } from "@/lib/store-order";

export function OrderEditorToolsActionsFootnotes({
  actions,
  canManageOrderMoney,
}: {
  actions: ReturnType<typeof actionsFor>;
  canManageOrderMoney: boolean;
}) {
  return (
    <>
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