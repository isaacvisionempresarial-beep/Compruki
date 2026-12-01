"use client";

import { cx } from "@/lib/cx";
import {
  botPanelLabelCap,
} from "@/components/panel/whatsapp-bot-panel-styles";
import type { WhatsAppBotPanelChromeProps } from "@/components/panel/whatsapp-bot-panel-chrome-props";

export function WhatsAppBotPanelChromeHeader({
  settings,
  faqReady,
}: Pick<WhatsAppBotPanelChromeProps, "settings" | "faqReady">) {
  return (
    <div className="flex flex-wrap items-start justify-between gap-2">
      <div className="min-w-0">
        <p className={botPanelLabelCap}>Agente AG-11</p>
        <h2 id="bot-wa" className="text-sm font-bold text-ink">
          Bot WhatsApp
        </h2>
        <p className="mt-0.5 text-[11px] text-muted">
          Auto-responde con FAQ de operación y ficha de producto. Handoff a CRM y retoma 24 h.
        </p>
      </div>
      <span
        className={cx(
          "rounded-[6px] px-2 py-0.5 text-[10px] font-bold uppercase",
          !faqReady
            ? "bg-warning-tint text-warning"
            : settings.enabled
              ? "bg-success-tint text-success"
              : "bg-subtle text-muted",
        )}
      >
        {!faqReady ? "Falta 024" : settings.enabled ? "Activo" : "Apagado"}
      </span>
    </div>
  );
}