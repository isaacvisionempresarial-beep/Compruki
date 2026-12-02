"use client";

import { useState } from "react";
import { attentionSheetCopyText } from "@/components/panel/attention-sheet-shared";

export function useAttentionSheetCopy() {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [failedId, setFailedId] = useState<string | null>(null);

  async function copy(id: string, text: string) {
    const ok = await attentionSheetCopyText(text);
    setCopiedId(ok ? id : null);
    setFailedId(ok ? null : id);
  }

  return { copiedId, failedId, copy };
}
