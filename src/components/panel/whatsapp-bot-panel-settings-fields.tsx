"use client";

import type { WhatsAppBotSettings } from "@/server/whatsapp-bot-settings";
import { WhatsAppBotPanelSettingsFieldsCaps } from "@/components/panel/whatsapp-bot-panel-settings-fields-caps";

export function WhatsAppBotPanelSettingsFields({ settings }: { settings: WhatsAppBotSettings }) {
  return (
    <>
      <label className="flex items-center gap-2 text-[11px] font-semibold text-ink">
        <input type="hidden" name="enabled" value="0" />
        <input
          type="checkbox"
          name="enabled"
          value="1"
          defaultChecked={settings.enabled}
          className="accent-ink"
        />
        Enviar solo a WhatsApp (piloto automático)
      </label>
      <WhatsAppBotPanelSettingsFieldsCaps settings={settings} />
      <label className="flex items-center gap-2 text-[11px] font-semibold text-ink">
        <input type="hidden" name="reengageEnabled" value="0" />
        <input
          type="checkbox"
          name="reengageEnabled"
          value="1"
          defaultChecked={settings.reengageEnabled}
          className="accent-ink"
        />
        Retomar chats antes de que cierre la ventana Meta
      </label>
    </>
  );
}
