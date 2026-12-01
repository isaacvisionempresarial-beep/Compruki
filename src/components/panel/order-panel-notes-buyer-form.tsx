import type { StoreOrder } from "@/lib/store-order";
import { BuyerNoteReviewCopy } from "@/components/panel/order-panel-notes-buyer-copy";
import { FormTools, type initialState } from "@/components/panel/order-panel-shared";

export function BuyerNoteReviewForm({ order, seen, state, action, pending }: {
  order: StoreOrder; seen: boolean; state: typeof initialState; action: (payload: FormData) => void; pending: boolean;
}) {
  return (
    <form action={action} className="grid gap-2">
      <input type="hidden" name="orderId" value={order.id} /><input type="hidden" name="intent" value={seen ? "quitar" : "leer"} />
      <BuyerNoteReviewCopy order={order} seen={seen} />
      {state.orderId === order.id && state.error ? <p role="alert" className="text-sm font-semibold text-danger">{state.error}</p> : null}
      <FormTools><button type="submit" title="No envía mensaje ni cobra. El total guardado no cambia." disabled={pending} className="inline-flex h-9 items-center justify-center rounded-[10px] border border-line bg-card px-3 text-sm font-semibold disabled:cursor-wait">{seen ? "Quitar lectura" : "Marqué leído"}</button></FormTools>
    </form>
  );
}
