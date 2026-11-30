import {
  buttonTone,
  FormTools,
  moneyStatusAction,
  ReasonAction,
} from "@/components/panel/order-panel-forms";
import { OrderEditorToolsBlocked } from "@/components/panel/order-editor-tools-blocked";
import { OrderEditorToolsPreviews } from "@/components/panel/order-editor-tools-previews";
import {
  actionsFor,
  confirmSizeError,
  needsCustomerReason,
  prepareDropiError,
  resolveIncidenceError,
  type SizeGuide,
  type StoreOrder,
} from "@/lib/store-order";

type ActionFn = (payload: FormData) => void;

export function OrderEditorTools({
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
  const confirmBlocked = order.status === "pendiente_confirmacion" ? confirmSizeError(order, sizeGuides) : null;
  const resolveBlocked = resolveIncidenceError(order);

  return (
    <section
      className="elevate-1 mt-3 rounded-[14px] border border-line bg-card px-3 py-2"
      aria-labelledby="pedido-herramientas"
    >
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Herramientas</p>
      <h2 id="pedido-herramientas" className="mt-0.5 scroll-mt-24 text-sm font-semibold">
        Herramientas del pedido
      </h2>
      {actions.length > 0 || prepareDropiError(order) || resolveBlocked || confirmBlocked ? (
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
          <OrderEditorToolsBlocked
            order={order}
            confirmBlocked={confirmBlocked}
            resolveBlocked={resolveBlocked}
          />
          <OrderEditorToolsPreviews order={order} actions={actions} />
        </>
      ) : (
        <div className="elevate-1 mt-2 rounded-[14px] border border-line bg-card px-3 py-2">
          <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Vacío</p>
          <p className="mt-0.5 text-sm text-muted">
            No hay una herramienta disponible en este estado. No cobra. El total guardado no cambia.
          </p>
        </div>
      )}
    </section>
  );
}