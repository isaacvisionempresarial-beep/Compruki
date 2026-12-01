"use client";

import { botPanelBtn } from "@/components/panel/whatsapp-bot-panel-styles";
import type { WhatsAppBotPanelFaqRowProps } from "@/components/panel/whatsapp-bot-panel-faq-row-props";

export function WhatsAppBotPanelFaqRowActions({
  entry,
  faqReady,
  deleteAction,
  deleting,
  toggleAction,
  toggling,
  onEdit,
}: WhatsAppBotPanelFaqRowProps) {
  return (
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
  );
}
