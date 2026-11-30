"use client";

import { QUICK_REPLY_CATEGORIES } from "@/lib/inbox-quick-replies";
import { cx } from "@/lib/cx";
import {
  type QuickReplyRow,
  quickRepliesArea as area,
  quickRepliesBtn as btn,
  quickRepliesBtnDark as btnDark,
  quickRepliesCtrl as ctrl,
} from "@/components/panel/quick-replies-panel-shared";

export function QuickRepliesPanelRow({
  entry,
  editing,
  setEditingId,
  saveAction,
  deleteAction,
  saving,
  deleting,
  ready,
}: {
  entry: QuickReplyRow;
  editing: boolean;
  setEditingId: (id: string | null) => void;
  saveAction: (payload: FormData) => void;
  deleteAction: (payload: FormData) => void;
  saving: boolean;
  deleting: boolean;
  ready: boolean;
}) {
  const catLabel =
    QUICK_REPLY_CATEGORIES.find((c) => c.id === entry.category)?.label || entry.category;

  return (
    <li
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
            <input name="label" required maxLength={80} defaultValue={entry.label} className={ctrl} />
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
}