"use client";

import { cx } from "@/lib/cx";
import type { WhatsAppBotSettings } from "@/server/whatsapp-bot-settings";
import {
  botPanelCard,
  botPanelLabelCap,
} from "@/components/panel/whatsapp-bot-panel-styles";

export function WhatsAppBotPanelChrome({
  settings,
  faqReady,
  error,
  flash,
}: {
  settings: WhatsAppBotSettings;
  faqReady: boolean;
  error: string | null;
  flash: string | null;
}) {
  return (
    <>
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

      {!faqReady ? (
        <p className="mt-2 rounded-[8px] bg-warning-tint px-2 py-1.5 text-[11px] text-warning">
          Ejecuta <span className="font-semibold">supabase/migrations/024_whatsapp_bot_faq.sql</span> en Supabase.
        </p>
      ) : null}

      {error ? <p className="mt-2 text-[11px] text-danger">{error}</p> : null}
      {flash ? <p className="mt-2 text-[11px] text-success">{flash}</p> : null}
    </>
  );
}

export { botPanelCard };