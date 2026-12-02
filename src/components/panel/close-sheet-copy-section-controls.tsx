"use client";

import { useCloseSheetCopy } from "@/components/panel/use-close-sheet-copy";
import { CloseSheetCopySectionNav } from "@/components/panel/close-sheet-copy-section-nav";
import { CloseSheetCopySectionFeedback } from "@/components/panel/close-sheet-copy-section-feedback";
import { CloseSheetCopySectionTextarea } from "@/components/panel/close-sheet-copy-section-textarea";
import type { CloseSheetCopySectionProps } from "@/components/panel/close-sheet-copy-section-props";

export function CloseSheetCopySectionControls({ fieldId, text }: CloseSheetCopySectionProps) {
  const { copied, showAll, onCopy, onToggle } = useCloseSheetCopy(text);
  return (
    <><CloseSheetCopySectionNav copied={copied} showAll={showAll} onCopy={onCopy} onToggle={onToggle} />
      <CloseSheetCopySectionTextarea fieldId={fieldId} text={text} showAll={showAll} /><CloseSheetCopySectionFeedback copied={copied} /></>
  );
}
