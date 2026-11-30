"use client";

import { useMemo, useState } from "react";
import type { WhatsAppActionState, WhatsAppTemplateRow } from "@/server/whatsapp-actions";
import type { WhatsAppConnectionState } from "@/server/whatsapp/connection";
import { btn, card, labelCap } from "@/components/panel/whatsapp-screen-shared";
import { WhatsAppTemplatesCreateForm } from "@/components/panel/whatsapp-templates-create-form";
import {
  computeTemplateStats,
  draftBodyPositions,
  pickSaludoTemplate,
  sortWhatsAppTemplates,
} from "@/components/panel/whatsapp-templates-derived";
import { WhatsAppTemplatesList } from "@/components/panel/whatsapp-templates-list";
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
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="min-w-0">
          <p className={labelCap}>Plantillas</p>
          <h2 id="wa-plantillas" className="mt-0.5 text-sm font-semibold">
            Enviar a aprobación
          </h2>
          <p className="mt-0.5 text-[11px] leading-4 text-muted">
            Meta revisa y, si queda APPROVED, se usa en el Inbox.
            {templateStats.total > 0
              ? ` · ${templateStats.approved} OK${
                  templateStats.approvedEs ? ` (${templateStats.approvedEs} ES)` : " · sin ES"
                }${templateStats.pending ? ` · ${templateStats.pending} pend.` : ""}${
                  templateStats.rejected ? ` · ${templateStats.rejected} rech.` : ""
                }`
              : ""}
          </p>
        </div>
        <form action={listAction}>
          <button type="submit" disabled={listing || !connection.env.ready} className={btn}>
            {listing ? "…" : "Actualizar"}
          </button>
        </form>
      </div>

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