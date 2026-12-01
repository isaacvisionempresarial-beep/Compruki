"use client";

import { cx } from "@/lib/cx";
import type { WhatsAppBotSettings } from "@/server/whatsapp-bot-settings";
import { botPanelCtrl, botPanelLabelCap } from "@/components/panel/whatsapp-bot-panel-styles";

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
      <div className="grid gap-1.5 sm:grid-cols-2 lg:grid-cols-4">
        <label className="block">
          <span className={botPanelLabelCap}>Reintentos handoff (min)</span>
          <input
            name="handoffRetryMinutes"
            type="number"
            min={1}
            max={1440}
            defaultValue={settings.handoffRetryMinutes}
            className={cx(botPanelCtrl, "mt-0.5")}
          />
        </label>
        <label className="block">
          <span className={botPanelLabelCap}>Escalar a CRM (min)</span>
          <input
            name="handoffEscalateMinutes"
            type="number"
            min={1}
            max={1440}
            defaultValue={settings.handoffEscalateMinutes}
            className={cx(botPanelCtrl, "mt-0.5")}
          />
        </label>
        <label className="block">
          <span className={botPanelLabelCap}>Tope envíos / día</span>
          <input
            name="dailySendCap"
            type="number"
            min={0}
            max={5000}
            defaultValue={settings.dailySendCap}
            className={cx(botPanelCtrl, "mt-0.5")}
          />
        </label>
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
      </div>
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