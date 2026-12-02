"use client";

import { useState } from "react";
import { closeSheetCopyText } from "@/components/panel/close-sheet-shared";

export function useCloseSheetCopy(text: string) {
  const [copied, setCopied] = useState<"ok" | "fail" | null>(null); const [showAll, setShowAll] = useState(false);

  async function copy() { setCopied((await closeSheetCopyText(text)) ? "ok" : "fail"); }

  return { copied, showAll, onCopy: () => void copy(), onToggle: () => setShowAll((value) => !value) };
}
