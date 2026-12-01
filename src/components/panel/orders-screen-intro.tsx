import Link from "next/link";
import { syncSectionHref } from "@/lib/store-order";

export function OrdersScreenTitleBlock() {
  return (
    <>
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Tienda</p>
      <h1 className="mt-0.5 text-[24px] leading-7 font-extrabold tracking-tight">Pedidos recibidos</h1>
      <p className="mt-2 text-xs leading-5 text-muted">
        Dropi no está conectado. El número se anota en Sincronización. El total guardado no cambia.
      </p>
      <nav aria-label="Vista" className="mt-3 flex flex-wrap items-center gap-2">
        <span className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Vista</span>
        <Link
          href={syncSectionHref("sync-crear")}
          className="inline-flex h-9 items-center rounded-[10px] border border-line bg-card px-3 text-sm font-semibold text-ink hover:bg-subtle"
        >
          Abrir sincronización
        </Link>
      </nav>
    </>
  );
}