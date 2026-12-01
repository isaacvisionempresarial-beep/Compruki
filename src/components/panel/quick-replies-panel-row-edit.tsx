"use client";

import {
  quickRepliesBtn as btn,
  quickRepliesBtnDark as btnDark,
} from "@/components/panel/quick-replies-panel-shared";
import { QuickRepliesPanelRowEditFields } from "@/components/panel/quick-replies-panel-row-edit-fields";
import type { QuickRepliesPanelRowEditProps } from "@/components/panel/quick-replies-panel-row-edit-props";

export function QuickRepliesPanelRowEdit({
  entry,
  saveAction,
  saving,
  setEditingId,
}: QuickRepliesPanelRowEditProps) {
  return (
    <form action={saveAction} className="space-y-1.5" onSubmit={() => setEditingId(null)}>
      <input type="hidden" name="id" value={entry.id} />
      <QuickRepliesPanelRowEditFields entry={entry} />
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