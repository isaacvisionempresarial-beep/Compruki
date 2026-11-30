"use client";

import { cx } from "@/lib/cx";
import type { TenantFaqEntry } from "@/server/tenant-faq";
import {
  BOT_FAQ_CATEGORIES,
  botPanelArea,
  botPanelBtn,
  botPanelBtnDark,
  botPanelCtrl,
  botPanelLabelCap,
} from "@/components/panel/whatsapp-bot-panel-styles";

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
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="min-w-0">
          <p className={botPanelLabelCap}>FAQ de operación</p>
          <h3 className="text-sm font-bold text-ink">
            Preguntas generales (Dropi / logística) · {faq.length}
          </h3>
          <p className="mt-0.5 text-[11px] text-muted">
            Edita, pausa o elimina. Si faltan las sugeridas Dropi, pulsa sincronizar. Producto =
            ficha.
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
            <input
              name="sortOrder"
              type="number"
              defaultValue={100}
              className={cx(botPanelCtrl, "mt-0.5")}
            />
          </label>
        </div>
        <label className="block">
          <span className={botPanelLabelCap}>Pregunta</span>
          <input name="question" required maxLength={240} className={cx(botPanelCtrl, "mt-0.5")} />
        </label>
        <label className="block">
          <span className={botPanelLabelCap}>Respuesta</span>
          <textarea
            name="answer"
            required
            maxLength={1200}
            rows={2}
            className={cx(botPanelArea, "mt-0.5")}
          />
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

      {faq.length === 0 ? (
        <p className="mt-2 text-[11px] text-muted">Aún no hay entradas FAQ.</p>
      ) : (
        <ul className="mt-2 space-y-1">
          {faq.map((entry) => {
            const editing = editingId === entry.id;
            return (
              <li
                key={entry.id}
                className={cx(
                  "rounded-[8px] border px-2 py-1.5 text-[11px]",
                  entry.enabled ? "border-line bg-canvas" : "border-line bg-subtle opacity-80",
                )}
              >
                {editing ? (
                  <form
                    action={faqAction}
                    className="space-y-1.5"
                    onSubmit={() => setEditingId(null)}
                  >
                    <input type="hidden" name="id" value={entry.id} />
                    <div className="grid gap-1.5 sm:grid-cols-2">
                      <select name="category" defaultValue={entry.category} className={botPanelCtrl}>
                        {BOT_FAQ_CATEGORIES.map(([id, label]) => (
                          <option key={id} value={id}>
                            {label}
                          </option>
                        ))}
                      </select>
                      <input
                        name="sortOrder"
                        type="number"
                        defaultValue={entry.sortOrder}
                        className={botPanelCtrl}
                      />
                    </div>
                    <input
                      name="question"
                      required
                      maxLength={240}
                      defaultValue={entry.question}
                      className={botPanelCtrl}
                    />
                    <textarea
                      name="answer"
                      required
                      maxLength={1200}
                      rows={2}
                      defaultValue={entry.answer}
                      className={botPanelArea}
                    />
                    <input
                      name="keywords"
                      maxLength={400}
                      defaultValue={entry.keywords}
                      className={botPanelCtrl}
                    />
                    <input type="hidden" name="enabled" value={entry.enabled ? "1" : "0"} />
                    <div className="flex flex-wrap gap-1">
                      <button type="submit" disabled={savingFaq} className={botPanelBtnDark}>
                        Guardar
                      </button>
                      <button type="button" className={botPanelBtn} onClick={() => setEditingId(null)}>
                        Cancelar
                      </button>
                    </div>
                  </form>
                ) : (
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div className="min-w-0 flex-1">
                      <p className="font-semibold leading-snug text-ink">
                        <span className="text-muted uppercase">{entry.category}</span>
                        {!entry.enabled ? (
                          <span className="ml-1 rounded-[4px] bg-warning-tint px-1 text-[9px] font-bold text-warning uppercase">
                            Pausada
                          </span>
                        ) : null}
                        {" · "}
                        {entry.question}
                      </p>
                      <p className="mt-0.5 line-clamp-2 leading-snug text-muted">{entry.answer}</p>
                      {entry.keywords ? (
                        <p className="mt-0.5 text-[10px] text-muted">Claves: {entry.keywords}</p>
                      ) : null}
                    </div>
                    <div className="flex shrink-0 flex-wrap gap-1">
                      <button type="button" className={botPanelBtn} onClick={() => setEditingId(entry.id)}>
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
                        <button
                          type="submit"
                          disabled={deleting || !faqReady}
                          className={botPanelBtn}
                          aria-label="Eliminar FAQ"
                        >
                          Eliminar
                        </button>
                      </form>
                    </div>
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}