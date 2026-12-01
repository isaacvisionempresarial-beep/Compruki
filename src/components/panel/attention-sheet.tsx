"use client";

import { AttentionSheetFullCopy } from "@/components/panel/attention-sheet-full-copy";
import { AttentionSheetHeader } from "@/components/panel/attention-sheet-header";
import type { AttentionSheetProps } from "@/components/panel/attention-sheet-props";
import { AttentionSheetQueues } from "@/components/panel/attention-sheet-queues";
import { useAttentionSheetDerived } from "@/components/panel/attention-sheet-derived";

export function AttentionSheet(props: AttentionSheetProps) {
  const { queues, fullText, copiedId, failedId, copy, totalRows } = useAttentionSheetDerived(props);

  return (
    <section className="mt-3" aria-labelledby="hoja-atender-titulo">
      <AttentionSheetHeader />
      {totalRows === 0 ? (
        <div className="elevate-1 mt-2 rounded-[14px] border border-line bg-card px-3 py-2">
          <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Vacío</p>
          <p className="mt-0.5 text-sm text-muted">No hay pedidos esperando un dato o una herramienta.</p>
        </div>
      ) : (
        <div className="mt-2 space-y-3">
          <AttentionSheetQueues
            queues={queues}
            canManageOrderMoney={props.canManageOrderMoney}
            priceGuides={props.priceGuides ?? []}
            costGuides={props.costGuides ?? []}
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