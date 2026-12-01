"use client";

import { WhatsAppBotPanelFaqListItem } from "@/components/panel/whatsapp-bot-panel-faq-list-item";
import type { WhatsAppBotPanelFaqListProps } from "@/components/panel/whatsapp-bot-panel-faq-list-props";

export function WhatsAppBotPanelFaqList({
  faq,
  faqReady,
  faqAction,
  savingFaq,
  deleteAction,
  deleting,
  toggleAction,
  toggling,
  editingId,
  setEditingId,
}: WhatsAppBotPanelFaqListProps) {
  if (faq.length === 0) {
    return <p className="mt-2 text-[11px] text-muted">Aún no hay entradas FAQ.</p>;
  }

  return (
    <ul className="mt-2 space-y-1">
      {faq.map((entry) => (
        <WhatsAppBotPanelFaqListItem
          key={entry.id}
          entry={entry}
          editing={editingId === entry.id}
          faqReady={faqReady}
          faqAction={faqAction}
          savingFaq={savingFaq}
          deleteAction={deleteAction}
          deleting={deleting}
          toggleAction={toggleAction}
          toggling={toggling}
          setEditingId={setEditingId}
        />
      ))}
    </ul>
  );
}