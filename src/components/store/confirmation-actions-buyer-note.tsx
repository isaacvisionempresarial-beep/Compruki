"use client";

import { useCustomerBuyerNote } from "@/components/store/confirmation-actions-buyer-note-state";
import { CustomerBuyerNoteBody } from "@/components/store/confirmation-actions-buyer-note-body";

export function CustomerBuyerNote({ orderId, token, note }: { orderId: string; token: string; note: string }) {
  const { action, ...rest } = useCustomerBuyerNote(note);

  return (
    <form action={action} className="rounded-[10px] border border-line bg-canvas px-3 py-2">
      <CustomerBuyerNoteBody orderId={orderId} token={token} {...rest} />
    </form>
  );
}
