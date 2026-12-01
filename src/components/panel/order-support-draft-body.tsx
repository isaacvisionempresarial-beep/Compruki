"use client";

import { useState } from "react";
import type { SupportResolutionDraft } from "@/server/agent-support-draft";
import { whatsAppHref } from "@/lib/store-order";
import { OrderSupportDraftBodyActions } from "@/components/panel/order-support-draft-body-actions";
import { OrderSupportDraftBodySections } from "@/components/panel/order-support-draft-body-sections";

export function OrderSupportDraftBody({ draft, phone }: { draft: SupportResolutionDraft; phone: string }) {
  const [copied, setCopied] = useState<"ok" | "fail" | null>(null);
  const waHref = draft.customerNote ? whatsAppHref(phone, draft.customerNote) : null;

  async function copyNote() {
    if (!draft.customerNote) return;
    try { await navigator.clipboard.writeText(draft.customerNote); setCopied("ok"); } catch { setCopied("fail"); }
  }

  return (
    <div className="mt-2 space-y-2 rounded-[10px] border border-line bg-canvas px-3 py-2">
      <OrderSupportDraftBodySections draft={draft} />
      <OrderSupportDraftBodyActions copied={copied} waHref={waHref} onCopyNote={() => void copyNote()} />
    </div>
  );
}
