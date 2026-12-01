import { DropiHandoff } from "@/components/panel/dropi-handoff";
import { StatusPill } from "@/components/panel/status-pill";
import { formatDay } from "@/lib/format";
import { canNoteDropiNumber, type StoreOrder } from "@/lib/store-order";
import { SyncOrderPageTools } from "@/app/panel/sincronizacion/[number]/sync-order-page-tools";

export function SyncOrderPageBody({ order }: { order: StoreOrder }) {
  return (
    <div className="mx-auto max-w-[1600px] pb-8">
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Operación</p>
      <div className="mt-0.5 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0">
          <h1 className="text-[24px] leading-7 font-extrabold tracking-tight">{order.number}</h1>
          <p className="mt-1 text-sm text-muted">
            Sincronización. {formatDay(order.createdAt.slice(0, 10))} · {order.customerName} · {order.city}
            {order.department ? ` · ${order.department}` : ""}
          </p>
        </div>
        <StatusPill status={order.status} />
      </div>
      <SyncOrderPageTools order={order} />
      {canNoteDropiNumber(order) ? (
        <>
          <p className="mt-3 max-w-2xl text-sm leading-5 text-muted">
            Dropi no está conectado. Copia los datos, créalo ahí a mano y escribe aquí el número que te
            devuelve. Esta página no lo envía. No cobra. El total guardado no cambia.
          </p>
          <DropiHandoff order={order} />
        </>
      ) : (
        <div className="elevate-1 mt-3 max-w-2xl rounded-[14px] border border-line bg-card px-3 py-2">
          <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Aviso</p>
          <p className="mt-0.5 text-sm leading-5 text-ink">
            Este pedido sigue pendiente. El número de Dropi se anota después de confirmarlo. Confírmalo en Pedidos.
          </p>
        </div>
      )}
    </div>
  );
}
