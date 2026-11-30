import Link from "next/link";
import { FormTools } from "@/components/panel/order-panel-forms";
import { blockedDropiAnswer } from "@/lib/dropi-provider";
import {
  customerMessage,
  orderDetailSectionHref,
  prepareDropiError,
  syncFocusHref,
  type StoreOrder,
} from "@/lib/store-order";

export function OrderEditorToolsBlocked({
  order,
  confirmBlocked,
  resolveBlocked,
}: {
  order: StoreOrder;
  confirmBlocked: string | null;
  resolveBlocked: string | null;
}) {
  if (!confirmBlocked && !prepareDropiError(order) && !resolveBlocked) return null;

  return (
    <details className="mt-3 rounded-[10px] border border-line bg-canvas px-3 py-2">
      <summary className="cursor-pointer">
        <span className="block text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Bloqueo</span>
        <span className="mt-0.5 block text-sm font-semibold text-muted">Herramientas bloqueadas y mensaje al cliente</span>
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
  );
}