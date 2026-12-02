"use client";

import { CloseSheetCopySectionControls } from "@/components/panel/close-sheet-copy-section-controls";
import type { CloseSheetCopySectionProps } from "@/components/panel/close-sheet-copy-section-props";

export function CloseSheetCopySection(props: CloseSheetCopySectionProps) {
  return (
    <div className="elevate-1 mt-2 rounded-[14px] border border-dashed border-line bg-card px-3 py-2.5">
      <p className="text-sm font-semibold">¿Pegar el cierre completo?</p>
      <p className="mt-0.5 text-xs leading-5 text-muted">Opcional. El resumen de arriba ya se puede leer. Usa esto solo si lo vas a pegar en otro lado.</p>
      <CloseSheetCopySectionControls {...props} />
    </div>
  );
}
