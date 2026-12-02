"use client";

import { useState } from "react";
import { btn } from "@/components/panel/whatsapp-screen-shared";
import { WhatsAppWebhookPanelInfo } from "@/components/panel/whatsapp-webhook-panel-info";

export function WhatsAppWebhookPanelHeader({ webhookUrl }: { webhookUrl: string }) {
  const [webhookCopied, setWebhookCopied] = useState(false);
  async function copyWebhookUrl() { try { await navigator.clipboard.writeText(webhookUrl); setWebhookCopied(true); window.setTimeout(() => setWebhookCopied(false), 1600); } catch { setWebhookCopied(false); } }
  return (
    <div className="flex flex-wrap items-start justify-between gap-2">
      <WhatsAppWebhookPanelInfo />
      <button type="button" className={btn} onClick={() => void copyWebhookUrl()}>{webhookCopied ? "Copiado" : "Copiar URL"}</button>
    </div>
  );
}
