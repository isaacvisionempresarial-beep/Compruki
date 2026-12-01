import Link from "next/link";
import { canNoteDropiNumber, syncFocusHref, type StoreOrder } from "@/lib/store-order";

export function OrderEditorDropi({ order }: { order: StoreOrder }) {
  return (
    <section
      className="elevate-1 mt-3 rounded-[14px] border border-line bg-card px-3 py-2"
      aria-labelledby="pedido-dropi"
    >
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Dropi</p>
      <h2 id="pedido-dropi" className="mt-0.5 scroll-mt-24 text-sm font-semibold">
        Sincronización
      </h2>
      {canNoteDropiNumber(order) ? (
        <>
          <p className="mt-1.5 text-xs leading-5 text-ink">
            {order.providerRef ? `Número: ${order.providerRef}. ` : "Falta el número de Dropi. "}
            No se envía desde aquí.
          </p>
          <nav aria-label="Vista" className="mt-3 flex flex-wrap items-center gap-2">
            <span className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Vista</span>
            <Link
              href={syncFocusHref(order.number)}
              className="inline-flex h-9 items-center rounded-[10px] border border-line bg-canvas px-3 text-sm font-semibold text-ink hover:bg-subtle"
            >
              Abrir sincronización
            </Link>
          </nav>
          <p className="mt-2 text-xs leading-5 text-muted"> El total guardado no cambia.</p>
        </>
      ) : (
        <p className="mt-1.5 text-xs leading-5 text-muted">
          El número se anota después de confirmar. Dropi no está conectado.
        </p>
      )}
    </section>
  );
}