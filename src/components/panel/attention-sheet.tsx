"use client";

import { useMemo, useState } from "react";
import { AttentionSheetFullCopy } from "@/components/panel/attention-sheet-full-copy";
import { AttentionSheetQueues } from "@/components/panel/attention-sheet-queues";
import { attentionSheetCopyText } from "@/components/panel/attention-sheet-shared";
import {
  attentionQueues,
  attentionSheetText,
  type CostGuide,
  type PriceGuide,
  type SizeGuide,
  type StoreOrder,
} from "@/lib/store-order";

export function AttentionSheet({
  orders,
  guides,
  priceGuides = [],
  costGuides = [],
  canManageOrderMoney,
}: {
  orders: StoreOrder[];
  guides: SizeGuide[];
  priceGuides?: PriceGuide[];
  costGuides?: CostGuide[];
  canManageOrderMoney: boolean;
}) {
  const queues = useMemo(
    () => attentionQueues(orders, guides, canManageOrderMoney, costGuides),
    [orders, guides, canManageOrderMoney, costGuides],
  );
  const fullText = useMemo(
    () => attentionSheetText(orders, guides, canManageOrderMoney, priceGuides, costGuides),
    [orders, guides, canManageOrderMoney, priceGuides, costGuides],
  );
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [failedId, setFailedId] = useState<string | null>(null);

  async function copy(id: string, text: string) {
    const ok = await attentionSheetCopyText(text);
    setCopiedId(ok ? id : null);
    setFailedId(ok ? null : id);
  }

  const totalRows = queues.reduce((sum, queue) => sum + queue.rows.length, 0);

  return (
    <section className="mt-3" aria-labelledby="hoja-atender-titulo">
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Copia</p>
      <h3 id="hoja-atender-titulo" className="mt-0.5 text-sm font-semibold">
        Por atender · copiar a mano
      </h3>
      <p className="mt-0.5 text-xs leading-5 text-muted">
        Esto no es la lista de trabajo (esa está arriba). Aquí solo preparas texto para pegar en WhatsApp o Dropi. Copia{" "}
        <span className="font-semibold text-ink">un pedido</span> o, si lo necesitas, toda la cola. No envía mensajes ni
        crea el pedido en Dropi.
      </p>

      {totalRows === 0 ? (
        <div className="elevate-1 mt-2 rounded-[14px] border border-line bg-card px-3 py-2">
          <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Vacío</p>
          <p className="mt-0.5 text-sm text-muted">No hay pedidos esperando un dato o una herramienta.</p>
        </div>
      ) : (
        <div className="mt-2 space-y-3">
          <AttentionSheetQueues
            queues={queues}
            canManageOrderMoney={canManageOrderMoney}
            priceGuides={priceGuides}
            costGuides={costGuides}
            copiedId={copiedId}
            failedId={failedId}
            onCopy={copy}
          />
          <AttentionSheetFullCopy fullText={fullText} />
        </div>
      )}
    </section>
  );
}