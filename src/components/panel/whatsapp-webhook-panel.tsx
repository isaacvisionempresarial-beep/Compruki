"use client";

import { useState } from "react";
import { btn, card } from "@/components/panel/whatsapp-screen-shared";
import { WhatsAppWebhookPanelInfo } from "@/components/panel/whatsapp-webhook-panel-info";

export function WhatsAppWebhookPanel({ webhookUrl }: { webhookUrl: string }) {
  const [webhookCopied, setWebhookCopied] = useState(false);
  async function copyWebhookUrl() {
    try { await navigator.clipboard.writeText(webhookUrl); setWebhookCopied(true); window.setTimeout(() => setWebhookCopied(false), 1600); } catch { setWebhookCopied(false); }
  }
  return (
    <section className={card} aria-labelledby="wa-webhook">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <WhatsAppWebhookPanelInfo />
        <button type="button" className={btn} onClick={() => void copyWebhookUrl()}>{webhookCopied ? "Copiado" : "Copiar URL"}</button>
      </div>
      <p className="mt-1.5 break-all rounded-[6px] border border-line bg-canvas px-2 py-1.5 text-[11px] font-semibold tabular-nums">{webhookUrl}</p>
    </section>
  );
}
