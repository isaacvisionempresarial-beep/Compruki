"use client";

import { cx } from "@/lib/cx";
import {
  BOT_FAQ_CATEGORIES,
  botPanelArea,
  botPanelBtnDark,
  botPanelCtrl,
  botPanelLabelCap,
} from "@/components/panel/whatsapp-bot-panel-styles";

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
      <div className="grid gap-1.5 sm:grid-cols-2">
        <label className="block">
          <span className={botPanelLabelCap}>Categoría</span>
          <select name="category" defaultValue="general" className={cx(botPanelCtrl, "mt-0.5")}>
            {BOT_FAQ_CATEGORIES.map(([id, label]) => (
              <option key={id} value={id}>
                {label}
              </option>
            ))}
          </select>
        </label>
        <label className="block">
          <span className={botPanelLabelCap}>Orden</span>
          <input name="sortOrder" type="number" defaultValue={100} className={cx(botPanelCtrl, "mt-0.5")} />
        </label>
      </div>
      <label className="block">
        <span className={botPanelLabelCap}>Pregunta</span>
        <input name="question" required maxLength={240} className={cx(botPanelCtrl, "mt-0.5")} />
      </label>
      <label className="block">
        <span className={botPanelLabelCap}>Respuesta</span>
        <textarea name="answer" required maxLength={1200} rows={2} className={cx(botPanelArea, "mt-0.5")} />
      </label>
      <label className="block">
        <span className={botPanelLabelCap}>Palabras clave (coma)</span>
        <input
          name="keywords"
          placeholder="pedido, estado, envio"
          maxLength={400}
          className={cx(botPanelCtrl, "mt-0.5")}
        />
      </label>
      <input type="hidden" name="enabled" value="1" />
      <button type="submit" disabled={savingFaq || !faqReady} className={botPanelBtnDark}>
        {savingFaq ? "Guardando…" : "Agregar FAQ"}
      </button>
    </form>
  );
}
