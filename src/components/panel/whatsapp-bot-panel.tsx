"use client";

import type { TenantFaqEntry } from "@/server/tenant-faq";
import type { WhatsAppBotSettings } from "@/server/whatsapp-bot-settings";
import { WhatsAppBotPanelFaq } from "@/components/panel/whatsapp-bot-panel-faq";
import { WhatsAppBotPanelSettings } from "@/components/panel/whatsapp-bot-panel-settings";
import { WhatsAppBotPanelChrome, botPanelCard } from "@/components/panel/whatsapp-bot-panel-chrome";
import { useWhatsAppBotPanelState } from "@/components/panel/use-whatsapp-bot-panel-state";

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
  const state = useWhatsAppBotPanelState(seedNote);

  return (
    <section className={botPanelCard} aria-labelledby="bot-wa">
      <WhatsAppBotPanelChrome
        settings={settings}
        faqReady={faqReady}
        error={state.error}
        flash={state.flash}
      />

      <WhatsAppBotPanelSettings
        settings={settings}
        faqReady={faqReady}
        settingsAction={state.settingsAction}
        savingSettings={state.savingSettings}
        maintAction={state.maintAction}
        runningMaint={state.runningMaint}
      />

      <WhatsAppBotPanelFaq
        faq={faq}
        faqReady={faqReady}
        faqAction={state.faqAction}
        savingFaq={state.savingFaq}
        deleteAction={state.deleteAction}
        deleting={state.deleting}
        toggleAction={state.toggleAction}
        toggling={state.toggling}
        seedAction={state.seedAction}
        seeding={state.seeding}
        editingId={state.editingId}
        setEditingId={state.setEditingId}
      />
    </section>
  );
}
