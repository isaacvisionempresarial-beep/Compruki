import Link from "next/link";
import {
  buttonTone,
  FormTools,
  moneyStatusAction,
  ReasonAction,
} from "@/components/panel/order-panel-forms";
import { blockedDropiAnswer } from "@/lib/dropi-provider";
import {
  actionsFor,
  applyOrderAction,
  confirmSizeError,
  customerMessage,
  needsCustomerReason,
  orderDetailSectionHref,
  prepareDropiError,
  resolveIncidenceError,
  syncFocusHref,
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
          {confirmBlocked || prepareDropiError(order) || resolveBlocked ? (
            <details className="mt-3 rounded-[10px] border border-line bg-canvas px-3 py-2">
              <summary className="cursor-pointer">
                <span className="block text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Bloqueo</span>
                <span className="mt-0.5 block text-sm font-semibold text-muted">
                  Herramientas bloqueadas y mensaje al cliente
                </span>
              </summary>
              <FormTools className="mt-2">
                {confirmBlocked ? (
                  <button
                    type="button"
                    disabled
                    title="Sigue bloqueado. No cobra ni cambia el total guardado."
                    className="inline-flex h-9 cursor-not-allowed items-center justify-center rounded-[10px] border border-line bg-card px-3 text-sm font-semibold text-muted"
                  >
                    Confirmar pedido
                  </button>
                ) : null}
                {prepareDropiError(order) ? (
                  <button
                    type="button"
                    disabled
                    title="Sigue bloqueado. No cobra ni cambia el total guardado."
                    className="inline-flex h-9 cursor-not-allowed items-center justify-center rounded-[10px] border border-line bg-card px-3 text-sm font-semibold text-muted"
                  >
                    Pasar a preparación
                  </button>
                ) : null}
                {resolveBlocked ? (
                  <button
                    type="button"
                    disabled
                    title="Sigue bloqueado. No cobra ni cambia el total guardado."
                    className="inline-flex h-9 cursor-not-allowed items-center justify-center rounded-[10px] border border-line bg-card px-3 text-sm font-semibold text-muted"
                  >
                    Resolver incidencia
                  </button>
                ) : null}
              </FormTools>
              {confirmBlocked ? (
                <p className="mt-3 max-w-xl text-sm leading-5 text-ink">
                  «Confirmar pedido» sigue bloqueado. {confirmBlocked} Confirmar no cambia el total guardado. Si más
                  adelante anotas esa elección y usas el botón, el mensaje para el cliente queda así.
                  <span className="mt-1 block font-normal text-muted">
                    {customerMessage({ ...order, status: "confirmado" })}
                  </span>
                </p>
              ) : null}
              {prepareDropiError(order) ? (
                <p className="mt-3 max-w-xl text-sm leading-5 text-ink">
                  «Pasar a preparación» sigue bloqueado hasta anotar un número en{" "}
                  <Link
                    href={orderDetailSectionHref(order.number, "pedido-dropi")}
                    className="font-semibold text-accent-strong"
                  >
                    este pedido
                  </Link>
                  {" o en "}
                  <Link href={syncFocusHref(order.number)} className="font-semibold text-accent-strong">
                    Sincronización
                  </Link>
                  . {blockedDropiAnswer("createOrder").detail} Pasar a preparación no cambia el total guardado. Si más
                  adelante anotas ese número y usas el botón, el mensaje para el cliente queda así.
                  <span className="mt-1 block font-normal text-muted">
                    {customerMessage({ ...order, status: "en_preparacion" })}
                  </span>
                </p>
              ) : null}
              {resolveBlocked ? (
                <p className="mt-3 max-w-xl text-sm leading-5 text-ink">
                  «Resolver incidencia» sigue bloqueado. {resolveBlocked} El total guardado no cambia. Si más adelante
                  guardas un motivo y usas el botón, el pedido vuelve a confirmado.
                  {prepareDropiError({ ...order, status: "confirmado" })
                    ? " «Pasar a preparación» seguiría bloqueado hasta anotar un número a mano."
                    : ""}{" "}
                  El mensaje para el cliente deja de hablar de la incidencia y queda así.
                  <span className="mt-1 block font-normal text-muted">
                    {customerMessage({ ...order, status: "confirmado" })}
                  </span>
                </p>
              ) : null}
            </details>
          ) : null}
          {actions.filter((item) => !needsCustomerReason(item.id)).length > 0 ? (
            <details className="mt-3 rounded-[10px] border border-line bg-canvas px-3 py-2">
              <summary className="cursor-pointer">
                <span className="block text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Vista</span>
                <span className="mt-0.5 block text-sm font-semibold text-muted">
                  Si más adelante… mensaje al cliente
                </span>
              </summary>
              {actions
                .filter((item) => !needsCustomerReason(item.id))
                .map((item) => {
                  const next = applyOrderAction(order, item.id);
                  if (!next.order) return null;
                  const previewOrder =
                    item.id === "resolver" ? next.order : { ...next.order, customerReason: undefined };
                  return (
                    <p key={`aviso-${item.id}`} className="mt-3 max-w-xl text-sm leading-5 text-ink">
                      Si usas «{item.label}», el mensaje para el cliente queda así. El total guardado no cambia.
                      <span className="mt-1 block font-normal text-muted">{customerMessage(previewOrder)}</span>
                    </p>
                  );
                })}
            </details>
          ) : null}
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
