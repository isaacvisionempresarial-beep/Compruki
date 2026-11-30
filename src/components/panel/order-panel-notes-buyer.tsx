"use client";

import { useActionState } from "react";
import { formatDay } from "@/lib/format";
import type { StoreOrder } from "@/lib/store-order";
import { markBuyerNoteSeenAction } from "@/server/store-actions";
import { FormTools, initialState } from "@/components/panel/order-panel-shared";

export function BuyerNoteReview({ order }: { order: StoreOrder }) {
  const [state, action, pending] = useActionState(markBuyerNoteSeenAction, initialState);
  const seen = Boolean(order.buyerNoteSeenAt);
  return (
    <div className="mt-3 grid gap-2 rounded-[10px] border border-line bg-canvas px-3 py-2">
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Comprador</p>
      <p className="text-sm leading-5">
        <span className="font-semibold">Aviso del cliente. </span>
        {order.buyerNote}
      </p>
      <form action={action} className="grid gap-2">
        <input type="hidden" name="orderId" value={order.id} />
        <input type="hidden" name="intent" value={seen ? "quitar" : "leer"} />
        {seen ? (
          <p className="text-sm leading-5 text-ink">
            Lo marcaste leído el {formatDay(order.buyerNoteSeenAt?.slice(0, 10) ?? "")}. Si quitas la marca, vuelve a Por
            atender. No envía mensaje. El total guardado no cambia.
          </p>
        ) : (
          <p className="text-sm leading-5 text-ink">
            Márcalo cuando lo hayas leído. Sale de Por atender. No envía mensaje ni cambia el estado. El total guardado
            no cambia.
          </p>
        )}
        {state.orderId === order.id && state.error ? (
          <p role="alert" className="text-sm font-semibold text-danger">
            {state.error}
          </p>
        ) : null}
        <FormTools>
          <button
            type="submit"
            title="No envía mensaje ni cobra. El total guardado no cambia."
            disabled={pending}
            className="inline-flex h-9 items-center justify-center rounded-[10px] border border-line bg-card px-3 text-sm font-semibold disabled:cursor-wait"
          >
            {seen ? "Quitar lectura" : "Marqué leído"}
          </button>
        </FormTools>
      </form>
    </div>
  );
}
