"use client";

import { useState } from "react";
import type { OrderPreparePack } from "@/server/agent-order-prepare";

export function useOrderPreparePanelCopy(pack: OrderPreparePack | null | undefined) {
  const [copied, setCopied] = useState<"ok" | "fail" | null>(null);

  async function copyHandoff() {
    if (!pack?.handoffText) return;
    try {
      await navigator.clipboard.writeText(pack.handoffText);
      setCopied("ok");
    } catch {
      setCopied("fail");
    }
  }

  return { copied, copyHandoff };
}