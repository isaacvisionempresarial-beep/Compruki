"use client";

import { cx } from "@/lib/cx";
import type { WhatsAppBotSettings } from "@/server/whatsapp-bot-settings";
import {
  botPanelBtn,
  botPanelBtnDark,
  botPanelCtrl,
  botPanelLabelCap,
} from "@/components/panel/whatsapp-bot-panel-styles";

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
      <div className="rounded-[8px] border border-line bg-canvas px-2 py-1.5 text-[10px] leading-4 text-muted">
        <p className="font-semibold text-ink">Cron Railway (retoma 24h + handoff)</p>
        <ol className="mt-1 list-decimal space-y-0.5 pl-3.5">
          <li>
            Variables: <span className="font-semibold text-ink">CRON_SECRET</span> (o usa{" "}
            <span className="font-semibold text-ink">META_WA_VERIFY_TOKEN</span>).
          </li>
          <li>
            Cron Job → URL{" "}
            <span className="font-semibold text-ink">/api/cron/whatsapp-bot</span> · cada 10–15 min ·
            header <span className="font-semibold text-ink">Authorization: Bearer …</span>
          </li>
          <li>
            Mientras tanto: botón <span className="font-semibold text-ink">Ejecutar retoma / handoff</span>.
            Cola Inbox: filtro <span className="font-semibold text-ink">Bot</span>.
          </li>
        </ol>
      </div>
    </form>
  );
}