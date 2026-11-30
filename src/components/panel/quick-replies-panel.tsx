"use client";

import { useActionState, useState } from "react";
import { QUICK_REPLY_CATEGORIES, type InboxQuickReply } from "@/lib/inbox-quick-replies";
import { cx } from "@/lib/cx";
import {
  deleteTenantQuickReplyAction,
  upsertTenantQuickReplyAction,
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

type QuickReplyRow = InboxQuickReply & { enabled: boolean; sortOrder: number };

export function QuickRepliesPanel({
  replies,
  ready,
}: {
  replies: QuickReplyRow[];
  ready: boolean;
}) {
  const [saveState, saveAction, saving] = useActionState(upsertTenantQuickReplyAction, empty);
  const [deleteState, deleteAction, deleting] = useActionState(deleteTenantQuickReplyAction, empty);
  const [editingId, setEditingId] = useState<string | null>(null);
  const flash = saveState.ok || deleteState.ok;
  const error = saveState.error || deleteState.error;

  return (
    <section className={card} aria-labelledby="quick-replies">
      <p className={labelCap}>Inbox</p>
      <h2 id="quick-replies" className="text-sm font-bold text-ink">
        Respuestas rápidas · {replies.length}
      </h2>
      <p className="mt-0.5 text-[11px] text-muted">
        Se usan en el composer del Inbox (filtro por categoría + lista). Usa{" "}
        <span className="font-semibold text-ink">{"{nombre}"}</span> para el nombre del contacto.
      </p>
      {!ready ? (
        <p className="mt-2 rounded-[8px] bg-warning-tint px-2 py-1.5 text-[11px] text-warning">
          Ejecuta <span className="font-semibold">supabase/migrations/026_tenant_quick_replies.sql</span>{" "}
          en Supabase. Mientras, el Inbox usa las respuestas por defecto.
        </p>
      ) : null}
      {error ? <p className="mt-2 text-[11px] text-danger">{error}</p> : null}
      {flash ? <p className="mt-2 text-[11px] text-success">{flash}</p> : null}

      <form
        action={saveAction}
        className="mt-2 space-y-1.5 rounded-[8px] border border-line bg-canvas px-2 py-1.5"
      >
        <p className="text-[10px] font-bold text-muted uppercase">Nueva respuesta</p>
        <div className="grid gap-1.5 sm:grid-cols-3">
          <label className="block">
            <span className={labelCap}>Categoría</span>
            <select name="category" defaultValue="general" className={cx(ctrl, "mt-0.5")}>
              {QUICK_REPLY_CATEGORIES.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.label}
                </option>
              ))}
            </select>
          </label>
          <label className="block">
            <span className={labelCap}>Etiqueta</span>
            <input name="label" required maxLength={80} className={cx(ctrl, "mt-0.5")} />
          </label>
          <label className="block">
            <span className={labelCap}>Orden</span>
            <input name="sortOrder" type="number" defaultValue={100} className={cx(ctrl, "mt-0.5")} />
          </label>
        </div>
        <label className="block">
          <span className={labelCap}>Texto</span>
          <textarea name="body" required maxLength={1200} rows={2} className={cx(area, "mt-0.5")} />
        </label>
        <input type="hidden" name="enabled" value="1" />
        <button type="submit" disabled={saving || !ready} className={btnDark}>
          {saving ? "Guardando…" : "Agregar respuesta"}
        </button>
      </form>

      {replies.length === 0 ? (
        <p className="mt-2 text-[11px] text-muted">Aún no hay respuestas rápidas.</p>
      ) : (
        <ul className="mt-2 space-y-1">
          {replies.map((entry) => {
            const editing = editingId === entry.id;
            const catLabel =
              QUICK_REPLY_CATEGORIES.find((c) => c.id === entry.category)?.label || entry.category;
            return (
              <li
                key={entry.id}
                className={cx(
                  "rounded-[8px] border px-2 py-1.5 text-[11px]",
                  entry.enabled ? "border-line bg-canvas" : "border-line bg-subtle opacity-80",
                )}
              >
                {editing ? (
                  <form action={saveAction} className="space-y-1.5" onSubmit={() => setEditingId(null)}>
                    <input type="hidden" name="id" value={entry.id} />
                    <div className="grid gap-1.5 sm:grid-cols-3">
                      <select name="category" defaultValue={entry.category} className={ctrl}>
                        {QUICK_REPLY_CATEGORIES.map((cat) => (
                          <option key={cat.id} value={cat.id}>
                            {cat.label}
                          </option>
                        ))}
                      </select>
                      <input
                        name="label"
                        required
                        maxLength={80}
                        defaultValue={entry.label}
                        className={ctrl}
                      />
                      <input
                        name="sortOrder"
                        type="number"
                        defaultValue={entry.sortOrder}
                        className={ctrl}
                      />
                    </div>
                    <textarea
                      name="body"
                      required
                      maxLength={1200}
                      rows={2}
                      defaultValue={entry.text}
                      className={area}
                    />
                    <input type="hidden" name="enabled" value={entry.enabled ? "1" : "0"} />
                    <div className="flex flex-wrap gap-1">
                      <button type="submit" disabled={saving} className={btnDark}>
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
                      <p className="font-semibold text-ink">
                        <span className="text-muted uppercase">{catLabel}</span>
                        {!entry.enabled ? (
                          <span className="ml-1 rounded-[4px] bg-warning-tint px-1 text-[9px] font-bold text-warning uppercase">
                            Pausada
                          </span>
                        ) : null}
                        {" · "}
                        {entry.label}
                      </p>
                      <p className="mt-0.5 line-clamp-2 text-muted">{entry.text}</p>
                    </div>
                    <div className="flex shrink-0 flex-wrap gap-1">
                      <button type="button" className={btn} onClick={() => setEditingId(entry.id)}>
                        Editar
                      </button>
                      <form action={saveAction}>
                        <input type="hidden" name="id" value={entry.id} />
                        <input type="hidden" name="category" value={entry.category} />
                        <input type="hidden" name="label" value={entry.label} />
                        <input type="hidden" name="body" value={entry.text} />
                        <input type="hidden" name="sortOrder" value={entry.sortOrder} />
                        <input type="hidden" name="enabled" value={entry.enabled ? "0" : "1"} />
                        <button type="submit" disabled={saving || !ready} className={btn}>
                          {entry.enabled ? "Pausar" : "Activar"}
                        </button>
                      </form>
                      <form action={deleteAction}>
                        <input type="hidden" name="id" value={entry.id} />
                        <button type="submit" disabled={deleting || !ready} className={btn}>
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
    </section>
  );
}
