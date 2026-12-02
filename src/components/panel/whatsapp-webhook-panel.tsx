"use client";

import { card } from "@/components/panel/whatsapp-screen-shared";
import { WhatsAppWebhookPanelHeader } from "@/components/panel/whatsapp-webhook-panel-header";

export function WhatsAppWebhookPanel({ webhookUrl }: { webhookUrl: string }) {
  return (
    <section className={card} aria-labelledby="wa-webhook">
      <WhatsAppWebhookPanelHeader webhookUrl={webhookUrl} />
      <p className="mt-1.5 break-all rounded-[6px] border border-line bg-canvas px-2 py-1.5 text-[11px] font-semibold tabular-nums">{webhookUrl}</p>
    </section>
  );
}
