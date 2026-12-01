"use client";

import { cx } from "@/lib/cx";
import type { WhatsAppBotSettings } from "@/server/whatsapp-bot-settings";
import { botPanelCtrl, botPanelLabelCap } from "@/components/panel/whatsapp-bot-panel-styles";

export function WhatsAppBotPanelSettingsFieldsCapsReengage({ settings }: { settings: WhatsAppBotSettings }) {
  return (
    <label className="block">
      <span className={botPanelLabelCap}>Retoma 24 h (horas antes)</span>
      <input
        name="reengageHoursBeforeClose"
        type="number"
        min={0.5}
        max={12}
        step={0.5}
        defaultValue={settings.reengageHoursBeforeClose}
        className={cx(botPanelCtrl, "mt-0.5")}
      />
    </label>
  );
}