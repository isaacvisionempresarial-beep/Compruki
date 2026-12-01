"use client";

import { botPanelBtn, botPanelLabelCap } from "@/components/panel/whatsapp-bot-panel-styles";
import { WhatsAppBotPanelFaqCreateForm } from "@/components/panel/whatsapp-bot-panel-faq-create-form";

export function WhatsAppBotPanelFaqCreate({
  faqReady,
  faqAction,
  savingFaq,
  seedAction,
  seeding,
  faqCount,
}: {
  faqReady: boolean;
  faqAction: (payload: FormData) => void;
  savingFaq: boolean;
  seedAction: (payload: FormData) => void;
  seeding: boolean;
  faqCount: number;
}) {
  return (
    <>
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="min-w-0">
          <p className={botPanelLabelCap}>FAQ de operación</p>
          <h3 className="text-sm font-bold text-ink">Preguntas generales (Dropi / logística) · {faqCount}</h3>
          <p className="mt-0.5 text-[11px] text-muted">
            Edita, pausa o elimina. Si faltan las sugeridas Dropi, pulsa sincronizar. Producto = ficha.
          </p>
        </div>
        <form action={seedAction}>
          <button type="submit" disabled={seeding || !faqReady} className={botPanelBtn}>
            {seeding ? "Sincronizando…" : "Sincronizar Dropi"}
          </button>
        </form>
      </div>

      <WhatsAppBotPanelFaqCreateForm faqReady={faqReady} faqAction={faqAction} savingFaq={savingFaq} />
    </>
  );
}
