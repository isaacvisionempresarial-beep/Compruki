"use client";

import { WhatsAppBotPanelFaqCreate } from "@/components/panel/whatsapp-bot-panel-faq-create";
import { WhatsAppBotPanelFaqList } from "@/components/panel/whatsapp-bot-panel-faq-list";
import type { WhatsAppBotPanelFaqProps } from "@/components/panel/whatsapp-bot-panel-faq-props";

export function WhatsAppBotPanelFaq({
  faq,
  faqReady,
  faqAction,
  savingFaq,
  deleteAction,
  deleting,
  toggleAction,
  toggling,
  seedAction,
  seeding,
  editingId,
  setEditingId,
}: WhatsAppBotPanelFaqProps) {
  return (
    <div className="mt-4 border-t border-line pt-3">
      <WhatsAppBotPanelFaqCreate
        faqReady={faqReady}
        faqAction={faqAction}
        savingFaq={savingFaq}
        seedAction={seedAction}
        seeding={seeding}
        faqCount={faq.length}
      />
      <WhatsAppBotPanelFaqList
        faq={faq}
        faqReady={faqReady}
        faqAction={faqAction}
        savingFaq={savingFaq}
        deleteAction={deleteAction}
        deleting={deleting}
        toggleAction={toggleAction}
        toggling={toggling}
        editingId={editingId}
        setEditingId={setEditingId}
      />
    </div>
  );
}