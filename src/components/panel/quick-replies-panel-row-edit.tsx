"use client";

import { QUICK_REPLY_CATEGORIES } from "@/lib/inbox-quick-replies";
import {
  type QuickReplyRow,
  quickRepliesArea as area,
  quickRepliesBtn as btn,
  quickRepliesBtnDark as btnDark,
  quickRepliesCtrl as ctrl,
} from "@/components/panel/quick-replies-panel-shared";

export function QuickRepliesPanelRowEdit({
  entry,
  saveAction,
  saving,
  setEditingId,
}: {
  entry: QuickReplyRow;
  saveAction: (payload: FormData) => void;
  saving: boolean;
  setEditingId: (id: string | null) => void;
}) {
  return (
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
  );
}