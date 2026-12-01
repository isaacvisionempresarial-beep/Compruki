import Link from "next/link";
import { blockedDropiAnswer } from "@/lib/dropi-provider";
import {
  customerMessage,
  orderDetailSectionHref,
  prepareDropiError,
  syncFocusHref,
  type StoreOrder,
} from "@/lib/store-order";

export function OrderEditorToolsBlockedPrepare({ order }: { order: StoreOrder }) {
  if (!prepareDropiError(order)) return null;
  return (
    <p className="mt-3 max-w-xl text-sm leading-5 text-ink">
      «Pasar a preparación» sigue bloqueado hasta anotar un número en{" "}
      <Link href={orderDetailSectionHref(order.number, "pedido-dropi")} className="font-semibold text-accent-strong">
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
  );
}
