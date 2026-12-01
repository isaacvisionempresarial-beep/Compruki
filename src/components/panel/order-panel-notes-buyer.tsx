"use client";

import { useActionState } from "react";
import type { StoreOrder } from "@/lib/store-order";
import { BuyerNoteReviewForm } from "@/components/panel/order-panel-notes-buyer-form";
import { markBuyerNoteSeenAction } from "@/server/store-actions";
import { initialState } from "@/components/panel/order-panel-shared";

export function BuyerNoteReview({ order }: { order: StoreOrder }) {
  const [state, action, pending] = useActionState(markBuyerNoteSeenAction, initialState);
  return (
    <div className="mt-3 grid gap-2 rounded-[10px] border border-line bg-canvas px-3 py-2">
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Comprador</p>
      <p className="text-sm leading-5"><span className="font-semibold">Aviso del cliente. </span>{order.buyerNote}</p>
      <BuyerNoteReviewForm order={order} seen={Boolean(order.buyerNoteSeenAt)} state={state} action={action} pending={pending} />
    </div>
  );
}
