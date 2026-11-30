"use client";

import type { TenantFaqEntry } from "@/server/tenant-faq";
import { WhatsAppBotPanelFaqCreate } from "@/components/panel/whatsapp-bot-panel-faq-create";
import { WhatsAppBotPanelFaqList } from "@/components/panel/whatsapp-bot-panel-faq-list";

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
}: {
  faq: TenantFaqEntry[];
  faqReady: boolean;
  faqAction: (payload: FormData) => void;
  savingFaq: boolean;
  deleteAction: (payload: FormData) => void;
  deleting: boolean;
  toggleAction: (payload: FormData) => void;
  toggling: boolean;
  seedAction: (payload: FormData) => void;
  seeding: boolean;
  editingId: string | null;
  setEditingId: (id: string | null) => void;
}) {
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