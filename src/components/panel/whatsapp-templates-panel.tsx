"use client";

import { WhatsAppTemplatesCreateForm } from "@/components/panel/whatsapp-templates-create-form";
import { WhatsAppTemplatesList } from "@/components/panel/whatsapp-templates-list";
import { WhatsAppTemplatesPanelHeader } from "@/components/panel/whatsapp-templates-panel-header";
import type { WhatsAppTemplatesPanelProps } from "@/components/panel/whatsapp-templates-panel-props";
import { useWhatsAppTemplatesPanelDraft } from "@/components/panel/use-whatsapp-templates-panel-draft";
import { WhatsAppTemplatesSaludoBanner } from "@/components/panel/whatsapp-templates-saludo-banner";
import { card } from "@/components/panel/whatsapp-screen-shared";

export function WhatsAppTemplatesPanel({ connection, templates, tplAction, tplBusy, tplState, listAction, listing, listState }: WhatsAppTemplatesPanelProps) {
  const { draftBody, setDraftBody, draftPositions, templateStats, saludoTemplate, sortedTemplates } = useWhatsAppTemplatesPanelDraft(templates);
  return (
    <section className={card} aria-labelledby="wa-plantillas">
      <WhatsAppTemplatesPanelHeader connection={connection} templateStats={templateStats} listAction={listAction} listing={listing} />
      <WhatsAppTemplatesSaludoBanner saludoTemplate={saludoTemplate} />
      <WhatsAppTemplatesCreateForm connection={connection} tplAction={tplAction} tplBusy={tplBusy} tplState={tplState} listState={listState} draftBody={draftBody} setDraftBody={setDraftBody} draftPositions={draftPositions} />
      <WhatsAppTemplatesList templates={sortedTemplates} />
    </section>
  );
}
