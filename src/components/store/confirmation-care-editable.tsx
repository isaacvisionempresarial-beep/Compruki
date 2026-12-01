"use client";

import { CustomerBuyerNote, CustomerCancel } from "@/components/store/confirmation-actions";
import type { CustomerOrder } from "@/lib/store-order";

export function ConfirmationCareEditable({ order, token }: { order: CustomerOrder; token: string }) {
  return (
    <details className="elevate-1 rounded-[14px] border border-line bg-card px-3 py-2">
      <summary className="cursor-pointer">
        <span className="block text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Cuidado</span>
        <span className="mt-0.5 block text-sm font-semibold text-ink">Aviso para la tienda y cancelar</span>
      </summary>
      <div className="mt-2 space-y-2">
        <CustomerBuyerNote orderId={order.id} token={token} note={order.buyerNote} /><CustomerCancel order={order} token={token} />
      </div>
    </details>
  );
}
