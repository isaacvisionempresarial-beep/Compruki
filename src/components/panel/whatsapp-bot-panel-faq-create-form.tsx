"use client";

import { botPanelBtnDark } from "@/components/panel/whatsapp-bot-panel-styles";
import { WhatsAppBotPanelFaqCreateFormFields } from "@/components/panel/whatsapp-bot-panel-faq-create-form-fields";

export function WhatsAppBotPanelFaqCreateForm({
  faqReady,
  faqAction,
  savingFaq,
}: {
  faqReady: boolean;
  faqAction: (payload: FormData) => void;
  savingFaq: boolean;
}) {
  return (
    <form
      action={faqAction}
      className="mt-2 space-y-1.5 rounded-[8px] border border-line bg-canvas px-2 py-1.5"
    >
      <p className="text-[10px] font-bold text-muted uppercase">Nueva FAQ</p>
      <WhatsAppBotPanelFaqCreateFormFields />
      <input type="hidden" name="enabled" value="1" />
      <button type="submit" disabled={savingFaq || !faqReady} className={botPanelBtnDark}>
        {savingFaq ? "Guardando…" : "Agregar FAQ"}
      </button>
    </form>
  );
}
