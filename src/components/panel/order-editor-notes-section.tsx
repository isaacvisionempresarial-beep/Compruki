import {
  CustomerNote,
  IncidenceReasonForm,
  InternalNoteForm,
  ReturnReasonForm,
} from "@/components/panel/order-panel-forms";
import type { StoreOrder } from "@/lib/store-order";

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