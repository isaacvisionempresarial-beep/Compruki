"use client";

import { cx } from "@/lib/cx";
import {
  quickRepliesArea as area,
  quickRepliesBtnDark as btnDark,
  quickRepliesLabelCap as labelCap,
} from "@/components/panel/quick-replies-panel-shared";
import { QuickRepliesPanelNewFormTop } from "@/components/panel/quick-replies-panel-new-form-top";
import type { QuickRepliesPanelNewFormProps } from "@/components/panel/quick-replies-panel-new-form-props";

export function QuickRepliesPanelNewForm({ saveAction, saving, ready }: QuickRepliesPanelNewFormProps) {
  return (
    <form
      action={saveAction}
      className="mt-2 space-y-1.5 rounded-[8px] border border-line bg-canvas px-2 py-1.5"
    >
      <p className="text-[10px] font-bold text-muted uppercase">Nueva respuesta</p>
      <QuickRepliesPanelNewFormTop />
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
