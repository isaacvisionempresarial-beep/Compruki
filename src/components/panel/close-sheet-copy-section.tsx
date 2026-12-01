"use client";

import { useState } from "react";
import { closeSheetCopyText } from "@/components/panel/close-sheet-shared";
import { CloseSheetCopySectionNav } from "@/components/panel/close-sheet-copy-section-nav";
import { CloseSheetCopySectionFeedback } from "@/components/panel/close-sheet-copy-section-feedback";
import { CloseSheetCopySectionTextarea } from "@/components/panel/close-sheet-copy-section-textarea";
import type { CloseSheetCopySectionProps } from "@/components/panel/close-sheet-copy-section-props";

export function CloseSheetCopySection({ fieldId, text }: CloseSheetCopySectionProps) {
  const [copied, setCopied] = useState<"ok" | "fail" | null>(null);
  const [showAll, setShowAll] = useState(false);

  async function copy() {
    setCopied((await closeSheetCopyText(text)) ? "ok" : "fail");
  }

  return (
    <div className="elevate-1 mt-2 rounded-[14px] border border-dashed border-line bg-card px-3 py-2.5">
      <p className="text-sm font-semibold">¿Pegar el cierre completo?</p>
      <p className="mt-0.5 text-xs leading-5 text-muted">Opcional. El resumen de arriba ya se puede leer. Usa esto solo si lo vas a pegar en otro lado.</p>
      <CloseSheetCopySectionNav copied={copied} showAll={showAll} onCopy={() => void copy()} onToggle={() => setShowAll((value) => !value)} />
      <CloseSheetCopySectionTextarea fieldId={fieldId} text={text} showAll={showAll} />
      <CloseSheetCopySectionFeedback copied={copied} />
    </div>
  );
}