import Link from "next/link";
import { orderFocusHref, type StoreOrder } from "@/lib/store-order";

export function SyncOrderPageTools({ order }: { order: StoreOrder }) {
  return (
    <nav aria-label="Herramientas" className="mt-3 flex flex-wrap items-center gap-2">
      <span className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Herramientas</span>
      <Link href="/panel/sincronizacion" title="Volver no cobra. El total guardado no cambia." className="inline-flex h-9 items-center rounded-[10px] border border-line bg-card px-3 text-sm font-semibold text-ink hover:bg-subtle">
        Volver a sincronización
      </Link>
      <Link href={orderFocusHref(order.number)} className="inline-flex h-9 items-center rounded-[10px] border border-line bg-card px-3 text-sm font-semibold text-ink hover:bg-subtle">
        Abrir el pedido
      </Link>
    </nav>
  );
}
