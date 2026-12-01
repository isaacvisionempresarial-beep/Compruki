"use client";

import { useState } from "react";
import { DispatchSheetBulkActions } from "@/components/panel/orders-dispatch-sheet-bulk-actions";
import type { DispatchSheetBulkProps } from "@/components/panel/orders-dispatch-sheet-bulk-props";

export function DispatchSheetBulk({ text, copiedId, failedId, onCopy }: DispatchSheetBulkProps) {
  const [showAll, setShowAll] = useState(false);

  return (
    <div className="elevate-1 rounded-[14px] border border-dashed border-line bg-card px-3 py-2.5">
      <p className="text-sm font-semibold">¿Pegar todos juntos?</p>
      <p className="mt-0.5 text-xs leading-5 text-muted">Opcional. Con muchos pedidos es más claro copiar uno por uno.</p>
      <DispatchSheetBulkActions text={text} copiedId={copiedId} onCopy={onCopy} showAll={showAll} setShowAll={setShowAll} />
      {showAll ? (
        <textarea id="hoja-despacho" readOnly rows={8} value={text} title="Leerlo no envía el pedido ni cobra. El total guardado no cambia." className="mt-2 min-h-32 w-full rounded-[10px] border border-line bg-canvas px-3 py-2 text-sm leading-5 text-ink focus:border-accent focus:outline-none" />
      ) : null}
      {failedId === "all" ? <p role="alert" className="mt-2 text-sm font-semibold text-danger">No se pudo copiar. Intenta de nuevo.</p> : null}
    </div>
  );
}
