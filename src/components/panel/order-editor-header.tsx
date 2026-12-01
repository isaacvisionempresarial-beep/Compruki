import Link from "next/link";
import { CollectedPill, StatusPill } from "@/components/panel/status-pill";
import { formatDay } from "@/lib/format";
import { canNoteDropiNumber, syncFocusHref, type StoreOrder } from "@/lib/store-order";

export function OrderEditorScopeBanner({ canManageOrderMoney }: { canManageOrderMoney: boolean }) {
  if (canManageOrderMoney) return null;
  return (
    <section className="elevate-1 mb-3 rounded-[14px] border border-line bg-card px-3 py-3">
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Alcance</p>
      <p className="mt-1 text-sm text-muted">
        Solo el propietario anota el flete, el recaudo, copia el costo de la ficha, cambia cantidades o productos y marca
        o quita el cobro. Puedes seguir el estado, la entrega, la talla o el tamaño y el aviso al cliente.
      </p>
    </section>
  );
}

export function OrderEditorHeaderBar({ order }: { order: StoreOrder }) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between sm:gap-4">
      <div className="min-w-0">
        <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Tienda</p>
        <h1 className="mt-0.5 text-[24px] leading-7 font-extrabold tracking-tight">{order.number}</h1>
        <p className="mt-1 text-xs text-muted">
          {formatDay(order.createdAt.slice(0, 10))} · {order.customerName} · {order.city}
          {order.department ? ` · ${order.department}` : ""}. El total guardado no cambia.
        </p>
        <div className="mt-2 flex flex-wrap items-center gap-2">
          <StatusPill status={order.status} />
          {order.collected ? <CollectedPill /> : null}
        </div>
      </div>
      <div className="shrink-0">
        <nav aria-label="Vista" className="flex flex-wrap items-center gap-2">
          <span className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Vista</span>
          <Link
            href="/panel/pedidos"
            className="inline-flex h-9 items-center justify-center rounded-[10px] border border-line bg-card px-3 text-sm font-semibold hover:bg-subtle"
          >
            Volver a pedidos
          </Link>
          {canNoteDropiNumber(order) ? (
            <Link
              href={syncFocusHref(order.number)}
              className="inline-flex h-9 items-center justify-center rounded-[10px] border border-line bg-card px-3 text-sm font-semibold hover:bg-subtle"
            >
              Sincronización
            </Link>
          ) : null}
        </nav>
      </div>
    </div>
  );
}