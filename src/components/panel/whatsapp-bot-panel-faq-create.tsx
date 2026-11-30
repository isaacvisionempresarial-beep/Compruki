"use client";

import { cx } from "@/lib/cx";
import {
  BOT_FAQ_CATEGORIES,
  botPanelArea,
  botPanelBtn,
  botPanelBtnDark,
  botPanelCtrl,
  botPanelLabelCap,
} from "@/components/panel/whatsapp-bot-panel-styles";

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
    </>
  );
}