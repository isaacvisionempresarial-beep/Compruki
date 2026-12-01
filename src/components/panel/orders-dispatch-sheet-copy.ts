"use client";

import { useState } from "react";

export function useDispatchSheetCopy() {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [failedId, setFailedId] = useState<string | null>(null);

  async function copy(id: string, value: string) {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedId(id);
      setFailedId(null);
    } catch {
      setCopiedId(null);
      setFailedId(id);
    }
  }

  return { copiedId, failedId, copy };
}