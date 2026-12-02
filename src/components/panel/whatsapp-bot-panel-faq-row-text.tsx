"use client";

import type { WhatsAppBotPanelFaqRowProps } from "@/components/panel/whatsapp-bot-panel-faq-row-props";

export function WhatsAppBotPanelFaqRowText({ entry }: Pick<WhatsAppBotPanelFaqRowProps, "entry">) {
  return (
    <div className="min-w-0 flex-1">
      <p className="font-semibold leading-snug text-ink">
        <span className="text-muted uppercase">{entry.category}</span>{!entry.enabled ? <span className="ml-1 rounded-[4px] bg-warning-tint px-1 text-[9px] font-bold text-warning uppercase">Pausada</span> : null}
        {" · "}{entry.question}
      </p>
      <p className="mt-0.5 line-clamp-2 leading-snug text-muted">{entry.answer}</p>
      {entry.keywords ? <p className="mt-0.5 text-[10px] text-muted">Claves: {entry.keywords}</p> : null}
    </div>
  );
}
