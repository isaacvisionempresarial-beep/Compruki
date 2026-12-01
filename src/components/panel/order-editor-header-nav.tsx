import Link from "next/link";
import { canNoteDropiNumber, syncFocusHref, type StoreOrder } from "@/lib/store-order";

const navLink = "inline-flex h-9 items-center justify-center rounded-[10px] border border-line bg-card px-3 text-sm font-semibold hover:bg-subtle";

export function OrderEditorHeaderNav({ order }: { order: StoreOrder }) {
  return (
    <div className="shrink-0">
      <nav aria-label="Vista" className="flex flex-wrap items-center gap-2">
        <span className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Vista</span>
        <Link href="/panel/pedidos" className={navLink}>Volver a pedidos</Link>
        {canNoteDropiNumber(order) ? <Link href={syncFocusHref(order.number)} className={navLink}>Sincronización</Link> : null}
      </nav>
    </div>
  );
}
