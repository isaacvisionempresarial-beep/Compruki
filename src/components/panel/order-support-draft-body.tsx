"use client";

import { useState } from "react";
import type { SupportResolutionDraft } from "@/server/agent-support-draft";
import { whatsAppHref } from "@/lib/store-order";
import { OrderSupportDraftBodyActions } from "@/components/panel/order-support-draft-body-actions";

export function OrderSupportDraftBody({
  draft,
  phone,
}: {
  draft: SupportResolutionDraft;
  phone: string;
}) {
  const [copied, setCopied] = useState<"ok" | "fail" | null>(null);
  const waHref = draft.customerNote ? whatsAppHref(phone, draft.customerNote) : null;

  async function copyNote() {
    if (!draft.customerNote) return;
    try {
      await navigator.clipboard.writeText(draft.customerNote);
      setCopied("ok");
    } catch {
      setCopied("fail");
    }
  }

  return (
    <div className="mt-2 space-y-2 rounded-[10px] border border-line bg-canvas px-3 py-2">
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">
        Fuente: {draft.via === "openai" ? "OpenAI" : "plantilla"}
        {draft.costEstimateCop > 0 ? ` · costo est. ${draft.costEstimateCop} COP` : ""}
      </p>
      <div>
        <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Pasos internos</p>
        <ul className="mt-1 space-y-1.5 text-sm text-muted">
          {draft.bullets.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
      </div>
      <div>
        <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Aviso al cliente</p>
        <p className="mt-1 text-sm leading-5 text-ink whitespace-pre-wrap">{draft.customerNote}</p>
      </div>
      <OrderSupportDraftBodyActions
        copied={copied}
        waHref={waHref}
        onCopyNote={() => void copyNote()}
      />
    </div>
  );
}
