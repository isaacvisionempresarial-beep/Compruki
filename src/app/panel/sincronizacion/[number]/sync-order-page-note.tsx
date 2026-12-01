import { DropiHandoff } from "@/components/panel/dropi-handoff";
import { canNoteDropiNumber, type StoreOrder } from "@/lib/store-order";

export function SyncOrderPageNote({ order }: { order: StoreOrder }) {
  if (canNoteDropiNumber(order)) {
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
  return (
    <div className="elevate-1 mt-3 max-w-2xl rounded-[14px] border border-line bg-card px-3 py-2">
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Aviso</p>
      <p className="mt-0.5 text-sm leading-5 text-ink">
        Este pedido sigue pendiente. El número de Dropi se anota después de confirmarlo. Confírmalo en Pedidos.
      </p>
    </div>
  );
}
