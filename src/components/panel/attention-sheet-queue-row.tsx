"use client";

import Link from "next/link";
import {
  attentionQueueOrderHref,
  attentionQueues,
  attentionRowCopyText,
  type CostGuide,
  type PriceGuide,
  type StoreOrder,
} from "@/lib/store-order";

type AttentionSheetQueueRow = ReturnType<typeof attentionQueues<StoreOrder>>[number]["rows"][number];

export function AttentionSheetQueueRow({
  queueId,
  queueTitle,
  row,
  canManageOrderMoney,
  priceGuides,
  costGuides,
  copiedId,
  failedId,
  onCopy,
}: {
  queueId: string;
  queueTitle: string;
  row: AttentionSheetQueueRow;
  canManageOrderMoney: boolean;
  priceGuides: PriceGuide[];
  costGuides: CostGuide[];
  copiedId: string | null;
  failedId: string | null;
  onCopy: (id: string, text: string) => void;
}) {
  const id = `${queueId}:${row.order.id}`;
  const text = attentionRowCopyText(queueTitle, row, canManageOrderMoney, priceGuides, costGuides);
  return (
    <li className="rounded-[12px] border border-line bg-canvas px-3 py-2.5">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="min-w-0">
          <p className="text-sm font-bold">{row.order.number}</p>
          <p className="mt-0.5 text-sm font-semibold">{row.order.customerName}</p>
          <p className="mt-0.5 text-xs text-muted">
            {[row.order.city, row.order.department].filter(Boolean).join(" · ")}
          </p>
          <p className="mt-1.5 text-xs leading-5 text-warning">{row.note}</p>
          <p className="mt-1 text-xs font-semibold text-primary">Siguiente: {row.cta}</p>
        </div>
        <div className="flex shrink-0 flex-wrap gap-2">
          <Link
            href={attentionQueueOrderHref(queueId, row.order.number)}
            className="inline-flex h-9 items-center rounded-[10px] border border-line bg-card px-3 text-sm font-semibold hover:bg-subtle"
          >
            Abrir
          </Link>
          <button
            type="button"
            title="Copia solo este pedido. No envía ni crea Dropi."
            className="inline-flex h-9 items-center rounded-[10px] bg-primary px-3 text-sm font-semibold text-on-dark"
            onClick={() => void onCopy(id, text)}
          >
            {copiedId === id ? "Copiado" : "Copiar este"}
          </button>
        </div>
      </div>
      {failedId === id ? (
        <p role="alert" className="mt-2 text-sm font-semibold text-danger">
          No se pudo copiar. Intenta de nuevo.
        </p>
      ) : null}
    </li>
  );
}
