"use client";

import { WhatsAppBotPanelFaqRowActions } from "@/components/panel/whatsapp-bot-panel-faq-row-actions";
import { WhatsAppBotPanelFaqRowText } from "@/components/panel/whatsapp-bot-panel-faq-row-text";
import type { WhatsAppBotPanelFaqRowProps } from "@/components/panel/whatsapp-bot-panel-faq-row-props";

export function WhatsAppBotPanelFaqRow(props: WhatsAppBotPanelFaqRowProps) {
  return (
    <div className="flex flex-wrap items-start justify-between gap-2">
      <WhatsAppBotPanelFaqRowText entry={props.entry} />
      <WhatsAppBotPanelFaqRowActions {...props} />
    </div>
  );
}
