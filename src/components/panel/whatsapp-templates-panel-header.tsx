"use client";

import { btn, labelCap } from "@/components/panel/whatsapp-screen-shared";
import type { computeTemplateStats } from "@/components/panel/whatsapp-templates-derived";
import type { WhatsAppConnectionState } from "@/server/whatsapp/connection";

export function WhatsAppTemplatesPanelHeader({
  connection,
  templateStats,
  listAction,
  listing,
}: {
  connection: WhatsAppConnectionState;
  templateStats: ReturnType<typeof computeTemplateStats>;
  listAction: (payload: FormData) => void;
  listing: boolean;
}) {
  return (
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
  );
}
