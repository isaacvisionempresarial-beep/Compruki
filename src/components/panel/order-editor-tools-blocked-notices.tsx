import Link from "next/link";
import { blockedDropiAnswer } from "@/lib/dropi-provider";
import {
  customerMessage,
  orderDetailSectionHref,
  prepareDropiError,
  syncFocusHref,
  type StoreOrder,
} from "@/lib/store-order";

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
    <>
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
    </>
  );
}
