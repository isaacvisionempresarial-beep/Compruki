"use client";

import { QUICK_REPLY_CATEGORIES } from "@/lib/inbox-quick-replies";
import { cx } from "@/lib/cx";
import {
  quickRepliesArea as area,
  quickRepliesBtnDark as btnDark,
  quickRepliesCtrl as ctrl,
  quickRepliesLabelCap as labelCap,
} from "@/components/panel/quick-replies-panel-shared";
import type { QuickRepliesPanelNewFormProps } from "@/components/panel/quick-replies-panel-new-form-props";

export function QuickRepliesPanelNewForm({ saveAction, saving, ready }: QuickRepliesPanelNewFormProps) {
  return (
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
  );
}