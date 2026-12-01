"use client";

import { botPanelBtn, botPanelBtnDark } from "@/components/panel/whatsapp-bot-panel-styles";

export function WhatsAppBotPanelFaqEditFormActions({
  savingFaq,
  onDone,
}: {
  savingFaq: boolean;
  onDone: () => void;
}) {
  return (
    <div className="flex flex-wrap gap-1">
      <button type="submit" disabled={savingFaq} className={botPanelBtnDark}>
        Guardar
      </button>
      <button type="button" className={botPanelBtn} onClick={onDone}>
        Cancelar
      </button>
    </div>
  );
}