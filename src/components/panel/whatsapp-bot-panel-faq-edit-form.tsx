"use client";

import type { TenantFaqEntry } from "@/server/tenant-faq";
import {
  BOT_FAQ_CATEGORIES,
  botPanelArea,
  botPanelBtn,
  botPanelBtnDark,
  botPanelCtrl,
} from "@/components/panel/whatsapp-bot-panel-styles";

export function WhatsAppBotPanelFaqEditForm({
  entry,
  faqAction,
  savingFaq,
  onDone,
}: {
  entry: TenantFaqEntry;
  faqAction: (payload: FormData) => void;
  savingFaq: boolean;
  onDone: () => void;
}) {
  return (
    <form action={faqAction} className="space-y-1.5" onSubmit={onDone}>
      <input type="hidden" name="id" value={entry.id} />
      <div className="grid gap-1.5 sm:grid-cols-2">
        <select name="category" defaultValue={entry.category} className={botPanelCtrl}>
          {BOT_FAQ_CATEGORIES.map(([id, label]) => (
            <option key={id} value={id}>
              {label}
            </option>
          ))}
        </select>
        <input name="sortOrder" type="number" defaultValue={entry.sortOrder} className={botPanelCtrl} />
      </div>
      <input name="question" required maxLength={240} defaultValue={entry.question} className={botPanelCtrl} />
      <textarea
        name="answer"
        required
        maxLength={1200}
        rows={2}
        defaultValue={entry.answer}
        className={botPanelArea}
      />
      <input name="keywords" maxLength={400} defaultValue={entry.keywords} className={botPanelCtrl} />
      <input type="hidden" name="enabled" value={entry.enabled ? "1" : "0"} />
      <div className="flex flex-wrap gap-1">
        <button type="submit" disabled={savingFaq} className={botPanelBtnDark}>
          Guardar
        </button>
        <button type="button" className={botPanelBtn} onClick={onDone}>
          Cancelar
        </button>
      </div>
    </form>
  );
}