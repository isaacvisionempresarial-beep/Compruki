"use client";

import { useActionState, useState } from "react";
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
import { WhatsAppBotPanelFaq } from "@/components/panel/whatsapp-bot-panel-faq";
import { WhatsAppBotPanelSettings } from "@/components/panel/whatsapp-bot-panel-settings";
import { WhatsAppBotPanelChrome, botPanelCard } from "@/components/panel/whatsapp-bot-panel-chrome";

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
      <WhatsAppBotPanelChrome settings={settings} faqReady={faqReady} error={error} flash={flash} />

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