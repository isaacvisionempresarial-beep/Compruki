"use client";

import { useState } from "react";
import { btn, card, labelCap } from "@/components/panel/whatsapp-screen-shared";

export function WhatsAppWebhookPanel({ webhookUrl }: { webhookUrl: string }) {
  const [webhookCopied, setWebhookCopied] = useState(false);

  async function copyWebhookUrl() {
    try {
      await navigator.clipboard.writeText(webhookUrl);
      setWebhookCopied(true);
      window.setTimeout(() => setWebhookCopied(false), 1600);
    } catch {
      setWebhookCopied(false);
    }
  }

  return (
    <section className={card} aria-labelledby="wa-webhook">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="min-w-0">
          <p className={labelCap}>Webhook</p>
          <h2 id="wa-webhook" className="mt-0.5 text-sm font-semibold">
            URL Meta Developer
          </h2>
          <p className="mt-0.5 text-[11px] leading-4 text-muted">
            Verify = <code className="text-ink">META_WA_VERIFY_TOKEN</code> · fields{" "}
            <code className="text-ink">messages</code>
          </p>
        </div>
        <button type="button" className={btn} onClick={() => void copyWebhookUrl()}>
          {webhookCopied ? "Copiado" : "Copiar URL"}
        </button>
      </div>
      <p className="mt-1.5 break-all rounded-[6px] border border-line bg-canvas px-2 py-1.5 text-[11px] font-semibold tabular-nums">
        {webhookUrl}
      </p>
    </section>
  );
}