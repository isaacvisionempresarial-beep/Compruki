import {
  buttonTone,
  FormTools,
  moneyStatusAction,
  ReasonAction,
} from "@/components/panel/order-panel-forms";
import {
  actionsFor,
  needsCustomerReason,
  type SizeGuide,
  type StoreOrder,
} from "@/lib/store-order";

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
      {actions.some((item) => needsCustomerReason(item.id)) ? (
        <div className="mt-2 space-y-2">
          {actions
            .filter((item) => needsCustomerReason(item.id))
            .map((item) => (
              <ReasonAction
                key={item.id}
                order={order}
                item={item}
                action={action}
                pending={pending}
                error={error?.includes("motivo") ? error : null}
              />
            ))}
        </div>
      ) : null}
      {actions.some((item) => !needsCustomerReason(item.id)) ? (
        <FormTools className="mt-2">
          {actions
            .filter((item) => !needsCustomerReason(item.id))
            .map((item) => (
              <form key={item.id} action={action} className="contents">
                <input type="hidden" name="orderId" value={order.id} />
                <input type="hidden" name="intent" value={item.id} />
                <button
                  type="submit"
                  title="No cambia el total guardado ni cobra en esta pantalla."
                  disabled={pending || (moneyStatusAction(item.id) && !canManageOrderMoney)}
                  className={`inline-flex h-9 items-center justify-center rounded-[10px] px-3 text-sm font-semibold ${
                    pending ? "disabled:cursor-wait" : "disabled:cursor-not-allowed"
                  } ${buttonTone[item.tone]}`}
                >
                  {item.label}
                </button>
              </form>
            ))}
        </FormTools>
      ) : null}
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