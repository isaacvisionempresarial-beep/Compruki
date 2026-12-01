import { DropiHandoff } from "@/components/panel/dropi-handoff";
import { canNoteDropiNumber, type StoreOrder } from "@/lib/store-order";
import { SyncOrderPageNotice } from "@/app/panel/sincronizacion/[number]/sync-order-page-notice";

export function SyncOrderPageNote({ order }: { order: StoreOrder }) {
  if (!canNoteDropiNumber(order)) return <SyncOrderPageNotice />;
  return (
    <>
      <p className="mt-3 max-w-2xl text-sm leading-5 text-muted">
        Dropi no está conectado. Copia los datos, créalo ahí a mano y escribe aquí el número que te
        devuelve. Esta página no lo envía. No cobra. El total guardado no cambia.
      </p>
      <DropiHandoff order={order} />
    </>
  );
}
