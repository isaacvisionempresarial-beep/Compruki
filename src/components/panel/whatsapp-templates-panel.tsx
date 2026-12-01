"use client";

import { useMemo, useState } from "react";
import type { WhatsAppActionState, WhatsAppTemplateRow } from "@/server/whatsapp-actions";
import type { WhatsAppConnectionState } from "@/server/whatsapp/connection";
import { card } from "@/components/panel/whatsapp-screen-shared";
import { WhatsAppTemplatesCreateForm } from "@/components/panel/whatsapp-templates-create-form";
import {
  computeTemplateStats,
  draftBodyPositions,
  pickSaludoTemplate,
  sortWhatsAppTemplates,
} from "@/components/panel/whatsapp-templates-derived";
import { WhatsAppTemplatesList } from "@/components/panel/whatsapp-templates-list";
import { WhatsAppTemplatesPanelHeader } from "@/components/panel/whatsapp-templates-panel-header";
import { WhatsAppTemplatesSaludoBanner } from "@/components/panel/whatsapp-templates-saludo-banner";

export function WhatsAppTemplatesPanel({
  connection,
  templates,
  tplAction,
  tplBusy,
  tplState,
  listAction,
  listing,
  listState,
}: {
  connection: WhatsAppConnectionState;
  templates: WhatsAppTemplateRow[];
  tplAction: (payload: FormData) => void;
  tplBusy: boolean;
  tplState: WhatsAppActionState;
  listAction: (payload: FormData) => void;
  listing: boolean;
  listState: WhatsAppActionState;
}) {
  const [draftBody, setDraftBody] = useState(
    "Hola {{1}}, te escribimos desde Compruki. ¿En qué te ayudamos?",
  );

  const draftPositions = useMemo(() => draftBodyPositions(draftBody), [draftBody]);
  const templateStats = useMemo(() => computeTemplateStats(templates), [templates]);
  const saludoTemplate = useMemo(() => pickSaludoTemplate(templates), [templates]);
  const sortedTemplates = useMemo(() => sortWhatsAppTemplates(templates), [templates]);

  return (
    <section className={card} aria-labelledby="wa-plantillas">
      <WhatsAppTemplatesPanelHeader
        connection={connection}
        templateStats={templateStats}
        listAction={listAction}
        listing={listing}
      />
      <WhatsAppTemplatesSaludoBanner saludoTemplate={saludoTemplate} />
      <WhatsAppTemplatesCreateForm
        connection={connection}
        tplAction={tplAction}
        tplBusy={tplBusy}
        tplState={tplState}
        listState={listState}
        draftBody={draftBody}
        setDraftBody={setDraftBody}
        draftPositions={draftPositions}
      />
      <WhatsAppTemplatesList templates={sortedTemplates} />
    </section>
  );
}
