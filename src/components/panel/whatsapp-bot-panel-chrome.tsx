"use client";

import { WhatsAppBotPanelChromeHeader } from "@/components/panel/whatsapp-bot-panel-chrome-header";
import type { WhatsAppBotPanelChromeProps } from "@/components/panel/whatsapp-bot-panel-chrome-props";
import { botPanelCard } from "@/components/panel/whatsapp-bot-panel-styles";

export function WhatsAppBotPanelChrome({
  settings,
  faqReady,
  error,
  flash,
}: WhatsAppBotPanelChromeProps) {
  return (
    <>
      <WhatsAppBotPanelChromeHeader settings={settings} faqReady={faqReady} />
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
