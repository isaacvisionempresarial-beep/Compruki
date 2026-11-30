"use client";

import { useActionState, useState } from "react";
import { cx } from "@/lib/cx";
import type { TenantFaqEntry } from "@/server/tenant-faq";
import type { WhatsAppBotSettings } from "@/server/whatsapp-bot-settings";
import {
  deleteTenantFaqAction,
  runBotMaintenanceAction,
  seedDropiFaqAction,
  toggleTenantFaqAction,
  updateWhatsAppBotSettingsAction,
  upsertTenantFaqAction,
  type BotPanelState,
} from "@/server/whatsapp-bot-actions";
import {
  botPanelCard,
  botPanelLabelCap,
} from "@/components/panel/whatsapp-bot-panel-styles";
import { WhatsAppBotPanelFaq } from "@/components/panel/whatsapp-bot-panel-faq";
import { WhatsAppBotPanelSettings } from "@/components/panel/whatsapp-bot-panel-settings";

const empty: BotPanelState = { error: null, ok: null };

export function WhatsAppBotPanel({
  settings,
  faq,
  faqReady,
  seedNote = null,
}: {
  settings: WhatsAppBotSettings;
  faq: TenantFaqEntry[];
  faqReady: boolean;
  seedNote?: string | null;
}) {
  const [settingsState, settingsAction, savingSettings] = useActionState(
    updateWhatsAppBotSettingsAction,
    empty,
  );
  const [faqState, faqAction, savingFaq] = useActionState(upsertTenantFaqAction, empty);
  const [deleteState, deleteAction, deleting] = useActionState(deleteTenantFaqAction, empty);
  const [toggleState, toggleAction, toggling] = useActionState(toggleTenantFaqAction, empty);
  const [seedState, seedAction, seeding] = useActionState(seedDropiFaqAction, empty);
  const [maintState, maintAction, runningMaint] = useActionState(runBotMaintenanceAction, empty);
  const [editingId, setEditingId] = useState<string | null>(null);

  const flash =
    settingsState.ok ||
    faqState.ok ||
    deleteState.ok ||
    toggleState.ok ||
    seedState.ok ||
    maintState.ok ||
    seedNote;
  const error =
    settingsState.error ||
    faqState.error ||
    deleteState.error ||
    toggleState.error ||
    seedState.error ||
    maintState.error;

  return (
    <section className={botPanelCard} aria-labelledby="bot-wa">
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
          Ejecuta <span className="font-semibold">supabase/migrations/024_whatsapp_bot_faq.sql</span>{" "}
          en Supabase.
        </p>
      ) : null}

      {error ? <p className="mt-2 text-[11px] text-danger">{error}</p> : null}
      {flash ? <p className="mt-2 text-[11px] text-success">{flash}</p> : null}

      <WhatsAppBotPanelSettings
        settings={settings}
        faqReady={faqReady}
        settingsAction={settingsAction}
        savingSettings={savingSettings}
        maintAction={maintAction}
        runningMaint={runningMaint}
      />

      <WhatsAppBotPanelFaq
        faq={faq}
        faqReady={faqReady}
        faqAction={faqAction}
        savingFaq={savingFaq}
        deleteAction={deleteAction}
        deleting={deleting}
        toggleAction={toggleAction}
        toggling={toggling}
        seedAction={seedAction}
        seeding={seeding}
        editingId={editingId}
        setEditingId={setEditingId}
      />
    </section>
  );
}