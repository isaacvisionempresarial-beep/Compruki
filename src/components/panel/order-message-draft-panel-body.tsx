"use client";

import { useState } from "react";
import type { CustomerMessageDraft } from "@/server/agent-customer-draft";
import { whatsAppHref } from "@/lib/store-order";
import { OrderMessageDraftPanelTools } from "@/components/panel/order-message-draft-panel-tools";

export function OrderMessageDraftPanelBody({
  draft,
  phone,
}: {
  draft: CustomerMessageDraft;
  phone: string;
}) {
  const [copied, setCopied] = useState<"ok" | "fail" | null>(null);
  const waHref = draft.text ? whatsAppHref(phone, draft.text) : null;

  async function copyText() {
    if (!draft.text) return;
    try {
      await navigator.clipboard.writeText(draft.text);
      setCopied("ok");
    } catch {
      setCopied("fail");
    }
  }

  return (
    <div className="mt-2 rounded-[10px] border border-line bg-canvas px-3 py-2">
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">
        Fuente: {draft.via === "openai" ? "OpenAI" : "plantilla"}
        {draft.costEstimateCop > 0 ? ` · costo est. ${draft.costEstimateCop} COP` : ""}
      </p>
      <p className="mt-1.5 text-sm leading-5 text-ink whitespace-pre-wrap">{draft.text}</p>
      <OrderMessageDraftPanelTools copied={copied} waHref={waHref} onCopy={() => void copyText()} />
    </div>
  );
}
