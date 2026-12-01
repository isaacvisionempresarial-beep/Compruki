import type { Dispatch, SetStateAction } from "react";
import type { DispatchSheetBulkProps } from "@/components/panel/orders-dispatch-sheet-bulk-props";

type Props = Pick<DispatchSheetBulkProps, "text" | "copiedId" | "onCopy"> & { showAll: boolean; setShowAll: Dispatch<SetStateAction<boolean>> };

export function DispatchSheetBulkActions({ text, copiedId, onCopy, showAll, setShowAll }: Props) {
  return (
    <nav aria-label="Hoja completa" className="mt-2 flex flex-wrap items-center gap-2">
      <button type="button" onClick={() => void onCopy("all", text)} className="inline-flex h-9 items-center rounded-[10px] border border-line bg-canvas px-3 text-sm font-semibold hover:bg-subtle">
        {copiedId === "all" ? "Hoja completa copiada" : "Copiar todos"}
      </button>
      <button type="button" onClick={() => setShowAll((value) => !value)} className="inline-flex h-9 items-center rounded-[10px] px-3 text-sm font-semibold text-muted underline-offset-2 hover:underline">
        {showAll ? "Ocultar texto" : "Ver texto completo"}
      </button>
    </nav>
  );
}
