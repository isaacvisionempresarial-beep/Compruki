import Link from "next/link";
import {
  CustomerNote,
  IncidenceReasonForm,
  InternalNoteForm,
  ReturnReasonForm,
} from "@/components/panel/order-panel-forms";
import { orderHistoryGrid } from "@/components/panel/order-editor-shared";
import { cx } from "@/lib/cx";
import { formatDay } from "@/lib/format";
import { canNoteDropiNumber, storedUtilityCaveat, syncFocusHref, type StoreOrder } from "@/lib/store-order";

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

export function OrderEditorNotes({ order }: { order: StoreOrder }) {
  return (
    <section
      className="elevate-1 mt-3 rounded-[14px] border border-line bg-card px-3 py-2"
      aria-labelledby="pedido-avisos"
    >
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Notas</p>
      <h2 id="pedido-avisos" className="mt-0.5 scroll-mt-24 text-sm font-semibold">
        Avisos y motivos
      </h2>
      <div className="mt-2 grid gap-3 xl:grid-cols-2">
        <InternalNoteForm order={order} />
        <IncidenceReasonForm order={order} />
        <ReturnReasonForm order={order} />
        <CustomerNote order={order} />
      </div>
    </section>
  );
}

export function OrderEditorHistory({ order }: { order: StoreOrder }) {
  return (
    <section
      className="elevate-1 mt-3 rounded-[14px] border border-line bg-card px-3 py-2"
      aria-labelledby="pedido-historial"
    >
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Registro</p>
      <h2 id="pedido-historial" className="mt-0.5 scroll-mt-24 text-sm font-semibold">
        Historial
      </h2>
      {order.history.length > 0 ? (
        <div className="mt-2 overflow-hidden rounded-[10px] border border-line">
          {storedUtilityCaveat(order) ? (
            <p className="border-b border-line px-3 py-2 text-xs leading-5 text-warning">
              {storedUtilityCaveat(order)}
            </p>
          ) : null}
          <div
            className={cx(
              "hidden items-end gap-4 border-b border-line bg-canvas px-3 py-2 text-[11px] font-semibold tracking-[0.08em] text-muted uppercase md:grid",
              orderHistoryGrid,
            )}
          >
            <span>Fecha</span>
            <span>Quién</span>
            <span>Cambio</span>
          </div>
          <ol className="divide-y divide-line text-sm">
            {order.history.map((event) => (
              <li key={event.id} className={cx("grid items-start gap-1 px-3 py-2 md:gap-4", orderHistoryGrid)}>
                <span>
                  <span className="mb-1 block text-[10px] font-bold tracking-[0.08em] text-muted uppercase md:hidden">
                    Fecha
                  </span>
                  {formatDay(event.at.slice(0, 10))}
                </span>
                <span>
                  <span className="mb-1 block text-[10px] font-bold tracking-[0.08em] text-muted uppercase md:hidden">
                    Quién
                  </span>
                  {event.actorName}
                </span>
                <span className="text-muted">
                  <span className="mb-1 block text-[10px] font-bold tracking-[0.08em] text-muted uppercase md:hidden">
                    Cambio
                  </span>
                  {event.summary}
                </span>
              </li>
            ))}
          </ol>
        </div>
      ) : (
        <div className="mt-2 rounded-[10px] border border-line bg-canvas px-3 py-2">
          <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Vacío</p>
          <p className="mt-0.5 text-sm text-muted">Todavía no hay movimientos anotados.</p>
        </div>
      )}
    </section>
  );
}
