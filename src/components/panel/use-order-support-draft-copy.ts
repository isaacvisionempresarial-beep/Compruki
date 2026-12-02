"use client";

import { useState } from "react";
import type { SupportResolutionDraft } from "@/server/agent-support-draft";
import { whatsAppHref } from "@/lib/store-order";

export function useOrderSupportDraftCopy(draft: SupportResolutionDraft, phone: string) {
  const [copied, setCopied] = useState<"ok" | "fail" | null>(null); const waHref = draft.customerNote ? whatsAppHref(phone, draft.customerNote) : null;

  async function copyNote() {
    if (!draft.customerNote) return;
    try { await navigator.clipboard.writeText(draft.customerNote); setCopied("ok"); } catch { setCopied("fail"); }
  }

  return { copied, waHref, onCopyNote: () => void copyNote() };
}
