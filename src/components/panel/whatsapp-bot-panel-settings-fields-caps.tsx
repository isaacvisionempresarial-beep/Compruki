"use client";

import type { WhatsAppBotSettings } from "@/server/whatsapp-bot-settings";
import { WhatsAppBotPanelSettingsFieldsCapsReengage } from "@/components/panel/whatsapp-bot-panel-settings-fields-caps-reengage";
import { WhatsAppBotPanelCapsNumber } from "@/components/panel/whatsapp-bot-panel-settings-fields-caps-number";

export function WhatsAppBotPanelSettingsFieldsCaps({ settings }: { settings: WhatsAppBotSettings }) {
  return (
    <div className="grid gap-1.5 sm:grid-cols-2 lg:grid-cols-4">
      <WhatsAppBotPanelCapsNumber
        label="Reintentos handoff (min)"
        name="handoffRetryMinutes"
        min={1}
        max={1440}
        defaultValue={settings.handoffRetryMinutes}
      />
      <WhatsAppBotPanelCapsNumber
        label="Escalar a CRM (min)"
        name="handoffEscalateMinutes"
        min={1}
        max={1440}
        defaultValue={settings.handoffEscalateMinutes}
      />
      <WhatsAppBotPanelCapsNumber
        label="Tope envíos / día"
        name="dailySendCap"
        min={0}
        max={5000}
        defaultValue={settings.dailySendCap}
      />
      <WhatsAppBotPanelSettingsFieldsCapsReengage settings={settings} />
    </div>
  );
}
