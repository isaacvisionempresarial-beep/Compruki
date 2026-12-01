"use client";

import type { WhatsAppBotSettings } from "@/server/whatsapp-bot-settings";
import { botPanelBtn, botPanelBtnDark } from "@/components/panel/whatsapp-bot-panel-styles";
import { WhatsAppBotPanelSettingsCronHelp } from "@/components/panel/whatsapp-bot-panel-settings-cron";
import { WhatsAppBotPanelSettingsFields } from "@/components/panel/whatsapp-bot-panel-settings-fields";

export function WhatsAppBotPanelSettings({
  settings,
  faqReady,
  settingsAction,
  savingSettings,
  maintAction,
  runningMaint,
}: {
  settings: WhatsAppBotSettings;
  faqReady: boolean;
  settingsAction: (payload: FormData) => void;
  savingSettings: boolean;
  maintAction: (payload: FormData) => void;
  runningMaint: boolean;
}) {
  return (
    <form action={settingsAction} className="mt-2 space-y-2">
      <WhatsAppBotPanelSettingsFields settings={settings} />
      <div className="flex flex-wrap gap-1.5">
        <button type="submit" disabled={savingSettings || !faqReady} className={botPanelBtnDark}>
          {savingSettings ? "Guardando…" : "Guardar bot"}
        </button>
        <button
          type="submit"
          formAction={maintAction}
          disabled={runningMaint || !faqReady || !settings.enabled}
          className={botPanelBtn}
          title="Retoma ventanas <N h y escala handoffs vencidos a CRM"
        >
          {runningMaint ? "Ejecutando…" : "Ejecutar retoma / handoff"}
        </button>
      </div>
      <WhatsAppBotPanelSettingsCronHelp />
    </form>
  );
}