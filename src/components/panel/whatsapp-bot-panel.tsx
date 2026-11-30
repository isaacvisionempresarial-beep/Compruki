"use client";

import { useActionState, useState } from "react";
import { cx } from "@/lib/cx";
import type { TenantFaqEntry } from "@/server/tenant-faq";
import type { WhatsAppBotSettings } from "@/server/whatsapp-bot-settings";
import {
  deleteTenantFaqAction,
  runBotMaintenanceAction,
  seedDropiFaqAction,
  toggleTenantFaqAction,
  updateWhatsAppBotSettingsAction,
  upsertTenantFaqAction,
  type BotPanelState,
} from "@/server/whatsapp-bot-actions";

const empty: BotPanelState = { error: null, ok: null };
const card = "elevate-1 mt-3 rounded-[12px] border border-line bg-card px-2.5 py-2";
const ctrl =
  "h-7 w-full rounded-[6px] border border-line bg-canvas px-2 text-[11px] text-ink outline-none focus:border-ink";
const area =
  "w-full rounded-[6px] border border-line bg-canvas px-2 py-1.5 text-[11px] text-ink outline-none focus:border-ink";
const btn =
  "inline-flex h-7 shrink-0 items-center justify-center rounded-[6px] border border-line bg-card px-2 text-[11px] font-semibold text-ink hover:bg-subtle disabled:opacity-50";
const btnDark =
  "inline-flex h-7 shrink-0 items-center justify-center rounded-[6px] bg-ink px-2.5 text-[11px] font-semibold text-canvas disabled:opacity-50";
const labelCap = "text-[10px] font-bold tracking-[0.08em] text-muted uppercase";

const CATEGORIES = [
  ["pedidos", "Pedidos"],
  ["envios", "Envíos"],
  ["pagos", "Pagos"],
  ["horarios", "Horarios"],
  ["postventa", "Posventa"],
  ["general", "General"],
] as const;

export function WhatsAppBotPanel({
  settings,
  faq,
  faqReady,
  seedNote = null,
}: {
  settings: WhatsAppBotSettings;
  faq: TenantFaqEntry[];
  faqReady: boolean;
  seedNote?: string | null;
}) {
  const [settingsState, settingsAction, savingSettings] = useActionState(
    updateWhatsAppBotSettingsAction,
    empty,
  );
  const [faqState, faqAction, savingFaq] = useActionState(upsertTenantFaqAction, empty);
  const [deleteState, deleteAction, deleting] = useActionState(deleteTenantFaqAction, empty);
  const [toggleState, toggleAction, toggling] = useActionState(toggleTenantFaqAction, empty);
  const [seedState, seedAction, seeding] = useActionState(seedDropiFaqAction, empty);
  const [maintState, maintAction, runningMaint] = useActionState(runBotMaintenanceAction, empty);
  const [editingId, setEditingId] = useState<string | null>(null);

  const flash =
    settingsState.ok ||
    faqState.ok ||
    deleteState.ok ||
    toggleState.ok ||
    seedState.ok ||
    maintState.ok ||
    seedNote;
  const error =
    settingsState.error ||
    faqState.error ||
    deleteState.error ||
    toggleState.error ||
    seedState.error ||
    maintState.error;

  return (
    <section className={card} aria-labelledby="bot-wa">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="min-w-0">
          <p className={labelCap}>Agente AG-11</p>
          <h2 id="bot-wa" className="text-sm font-bold text-ink">
            Bot WhatsApp
          </h2>
          <p className="mt-0.5 text-[11px] text-muted">
            Auto-responde con FAQ de operación y ficha de producto. Handoff a CRM y retoma 24 h.
          </p>
        </div>
        <span
          className={cx(
            "rounded-[6px] px-2 py-0.5 text-[10px] font-bold uppercase",
            !faqReady
              ? "bg-warning-tint text-warning"
              : settings.enabled
                ? "bg-success-tint text-success"
                : "bg-subtle text-muted",
          )}
        >
          {!faqReady ? "Falta 024" : settings.enabled ? "Activo" : "Apagado"}
        </span>
      </div>

      {!faqReady ? (
        <p className="mt-2 rounded-[8px] bg-warning-tint px-2 py-1.5 text-[11px] text-warning">
          Ejecuta <span className="font-semibold">supabase/migrations/024_whatsapp_bot_faq.sql</span>{" "}
          en Supabase.
        </p>
      ) : null}

      {error ? <p className="mt-2 text-[11px] text-danger">{error}</p> : null}
      {flash ? <p className="mt-2 text-[11px] text-success">{flash}</p> : null}

      <form action={settingsAction} className="mt-2 space-y-2">
        <label className="flex items-center gap-2 text-[11px] font-semibold text-ink">
          <input type="hidden" name="enabled" value="0" />
          <input
            type="checkbox"
            name="enabled"
            value="1"
            defaultChecked={settings.enabled}
            className="accent-ink"
          />
          Enviar solo a WhatsApp (piloto automático)
        </label>
        <div className="grid gap-1.5 sm:grid-cols-2 lg:grid-cols-4">
          <label className="block">
            <span className={labelCap}>Reintentos handoff (min)</span>
            <input
              name="handoffRetryMinutes"
              type="number"
              min={1}
              max={1440}
              defaultValue={settings.handoffRetryMinutes}
              className={cx(ctrl, "mt-0.5")}
            />
          </label>
          <label className="block">
            <span className={labelCap}>Escalar a CRM (min)</span>
            <input
              name="handoffEscalateMinutes"
              type="number"
              min={1}
              max={1440}
              defaultValue={settings.handoffEscalateMinutes}
              className={cx(ctrl, "mt-0.5")}
            />
          </label>
          <label className="block">
            <span className={labelCap}>Tope envíos / día</span>
            <input
              name="dailySendCap"
              type="number"
              min={0}
              max={5000}
              defaultValue={settings.dailySendCap}
              className={cx(ctrl, "mt-0.5")}
            />
          </label>
          <label className="block">
            <span className={labelCap}>Retoma 24 h (horas antes)</span>
            <input
              name="reengageHoursBeforeClose"
              type="number"
              min={0.5}
              max={12}
              step={0.5}
              defaultValue={settings.reengageHoursBeforeClose}
              className={cx(ctrl, "mt-0.5")}
            />
          </label>
        </div>
        <label className="flex items-center gap-2 text-[11px] font-semibold text-ink">
          <input type="hidden" name="reengageEnabled" value="0" />
          <input
            type="checkbox"
            name="reengageEnabled"
            value="1"
            defaultChecked={settings.reengageEnabled}
            className="accent-ink"
          />
          Retomar chats antes de que cierre la ventana Meta
        </label>
        <div className="flex flex-wrap gap-1.5">
          <button type="submit" disabled={savingSettings || !faqReady} className={btnDark}>
            {savingSettings ? "Guardando…" : "Guardar bot"}
          </button>
          <button
            type="submit"
            formAction={maintAction}
            disabled={runningMaint || !faqReady || !settings.enabled}
            className={btn}
            title="Retoma ventanas <N h y escala handoffs vencidos a CRM"
          >
            {runningMaint ? "Ejecutando…" : "Ejecutar retoma / handoff"}
          </button>
        </div>
        <div className="rounded-[8px] border border-line bg-canvas px-2 py-1.5 text-[10px] leading-4 text-muted">
          <p className="font-semibold text-ink">Cron Railway (retoma 24h + handoff)</p>
          <ol className="mt-1 list-decimal space-y-0.5 pl-3.5">
            <li>
              Variables: <span className="font-semibold text-ink">CRON_SECRET</span> (o usa{" "}
              <span className="font-semibold text-ink">META_WA_VERIFY_TOKEN</span>).
            </li>
            <li>
              Cron Job → URL{" "}
              <span className="font-semibold text-ink">/api/cron/whatsapp-bot</span> · cada 10–15 min ·
              header <span className="font-semibold text-ink">Authorization: Bearer …</span>
            </li>
            <li>
              Mientras tanto: botón <span className="font-semibold text-ink">Ejecutar retoma / handoff</span>.
              Cola Inbox: filtro <span className="font-semibold text-ink">Bot</span>.
            </li>
          </ol>
        </div>
      </form>

      <div className="mt-4 border-t border-line pt-3">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div className="min-w-0">
            <p className={labelCap}>FAQ de operación</p>
            <h3 className="text-sm font-bold text-ink">
              Preguntas generales (Dropi / logística) · {faq.length}
            </h3>
            <p className="mt-0.5 text-[11px] text-muted">
              Edita, pausa o elimina. Si faltan las sugeridas Dropi, pulsa sincronizar. Producto =
              ficha.
            </p>
          </div>
          <form action={seedAction}>
            <button type="submit" disabled={seeding || !faqReady} className={btn}>
              {seeding ? "Sincronizando…" : "Sincronizar Dropi"}
            </button>
          </form>
        </div>

        <form action={faqAction} className="mt-2 space-y-1.5 rounded-[8px] border border-line bg-canvas px-2 py-1.5">
          <p className="text-[10px] font-bold text-muted uppercase">Nueva FAQ</p>
          <div className="grid gap-1.5 sm:grid-cols-2">
            <label className="block">
              <span className={labelCap}>Categoría</span>
              <select name="category" defaultValue="general" className={cx(ctrl, "mt-0.5")}>
                {CATEGORIES.map(([id, label]) => (
                  <option key={id} value={id}>
                    {label}
                  </option>
                ))}
              </select>
            </label>
            <label className="block">
              <span className={labelCap}>Orden</span>
              <input name="sortOrder" type="number" defaultValue={100} className={cx(ctrl, "mt-0.5")} />
            </label>
          </div>
          <label className="block">
            <span className={labelCap}>Pregunta</span>
            <input name="question" required maxLength={240} className={cx(ctrl, "mt-0.5")} />
          </label>
          <label className="block">
            <span className={labelCap}>Respuesta</span>
            <textarea name="answer" required maxLength={1200} rows={2} className={cx(area, "mt-0.5")} />
          </label>
          <label className="block">
            <span className={labelCap}>Palabras clave (coma)</span>
            <input
              name="keywords"
              placeholder="pedido, estado, envio"
              maxLength={400}
              className={cx(ctrl, "mt-0.5")}
            />
          </label>
          <input type="hidden" name="enabled" value="1" />
          <button type="submit" disabled={savingFaq || !faqReady} className={btnDark}>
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
                        <select name="category" defaultValue={entry.category} className={ctrl}>
                          {CATEGORIES.map(([id, label]) => (
                            <option key={id} value={id}>
                              {label}
                            </option>
                          ))}
                        </select>
                        <input
                          name="sortOrder"
                          type="number"
                          defaultValue={entry.sortOrder}
                          className={ctrl}
                        />
                      </div>
                      <input
                        name="question"
                        required
                        maxLength={240}
                        defaultValue={entry.question}
                        className={ctrl}
                      />
                      <textarea
                        name="answer"
                        required
                        maxLength={1200}
                        rows={2}
                        defaultValue={entry.answer}
                        className={area}
                      />
                      <input
                        name="keywords"
                        maxLength={400}
                        defaultValue={entry.keywords}
                        className={ctrl}
                      />
                      <input type="hidden" name="enabled" value={entry.enabled ? "1" : "0"} />
                      <div className="flex flex-wrap gap-1">
                        <button type="submit" disabled={savingFaq} className={btnDark}>
                          Guardar
                        </button>
                        <button type="button" className={btn} onClick={() => setEditingId(null)}>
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
                        <button type="button" className={btn} onClick={() => setEditingId(entry.id)}>
                          Editar
                        </button>
                        <form action={toggleAction}>
                          <input type="hidden" name="id" value={entry.id} />
                          <input type="hidden" name="enabled" value={entry.enabled ? "0" : "1"} />
                          <button type="submit" disabled={toggling || !faqReady} className={btn}>
                            {entry.enabled ? "Pausar" : "Activar"}
                          </button>
                        </form>
                        <form action={deleteAction}>
                          <input type="hidden" name="id" value={entry.id} />
                          <button
                            type="submit"
                            disabled={deleting || !faqReady}
                            className={btn}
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
    </section>
  );
}
