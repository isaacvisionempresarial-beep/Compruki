import Link from "next/link";
import {
  awaitsDropiNumber,
  needsClosedDropiNumber,
  needsIncidenceDropiNumber,
  orderDetailSectionHref,
  syncFocusHref,
  type StoreOrder,
} from "@/lib/store-order";

export function OrderEditorStatusQueuesDropi({ order }: { order: StoreOrder }) {
  if (!(awaitsDropiNumber(order) || needsIncidenceDropiNumber(order) || needsClosedDropiNumber(order))) {
    return null;
  }
  return (
    <p className="mt-1 text-xs leading-5 text-warning">
      Falta número Dropi —{" "}
      <Link
        href={orderDetailSectionHref(order.number, "pedido-dropi")}
        className="font-semibold underline decoration-warning/40 underline-offset-2 hover:decoration-warning"
      >
        ver en este pedido
      </Link>
      {" · "}
      <Link
        href={syncFocusHref(order.number)}
        className="font-semibold underline decoration-warning/40 underline-offset-2 hover:decoration-warning"
      >
        abrir Sincronización
      </Link>
      .
    </p>
  );
}
