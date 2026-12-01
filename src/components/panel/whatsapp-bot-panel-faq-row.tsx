"use client";

import type { TenantFaqEntry } from "@/server/tenant-faq";
import { botPanelBtn } from "@/components/panel/whatsapp-bot-panel-styles";

export function WhatsAppBotPanelFaqRow({
  entry,
  faqReady,
  deleteAction,
  deleting,
  toggleAction,
  toggling,
  onEdit,
}: {
  entry: TenantFaqEntry;
  faqReady: boolean;
  deleteAction: (payload: FormData) => void;
  deleting: boolean;
  toggleAction: (payload: FormData) => void;
  toggling: boolean;
  onEdit: () => void;
}) {
  return (
    <div className="flex flex-wrap items-start justify-between gap-2">
      <div className="min-w-0 flex-1">
        <p className="font-semibold leading-snug text-ink">
          <span className="text-muted uppercase">{entry.category}</span>
          {!entry.enabled ? (
            <span className="ml-1 rounded-[4px] bg-warning-tint px-1 text-[9px] font-bold text-warning uppercase">
              Pausada
            </span>
          ) : null}
          {" · "}
          {entry.question}
        </p>
        <p className="mt-0.5 line-clamp-2 leading-snug text-muted">{entry.answer}</p>
        {entry.keywords ? <p className="mt-0.5 text-[10px] text-muted">Claves: {entry.keywords}</p> : null}
      </div>
      <div className="flex shrink-0 flex-wrap gap-1">
        <button type="button" className={botPanelBtn} onClick={onEdit}>
          Editar
        </button>
        <form action={toggleAction}>
          <input type="hidden" name="id" value={entry.id} />
          <input type="hidden" name="enabled" value={entry.enabled ? "0" : "1"} />
          <button type="submit" disabled={toggling || !faqReady} className={botPanelBtn}>
            {entry.enabled ? "Pausar" : "Activar"}
          </button>
        </form>
        <form action={deleteAction}>
          <input type="hidden" name="id" value={entry.id} />
          <button type="submit" disabled={deleting || !faqReady} className={botPanelBtn} aria-label="Eliminar FAQ">
            Eliminar
          </button>
        </form>
      </div>
    </div>
  );
}