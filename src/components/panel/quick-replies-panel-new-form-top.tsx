"use client";

import { QUICK_REPLY_CATEGORIES } from "@/lib/inbox-quick-replies";
import { cx } from "@/lib/cx";
import {
  quickRepliesCtrl as ctrl,
  quickRepliesLabelCap as labelCap,
} from "@/components/panel/quick-replies-panel-shared";

export function QuickRepliesPanelNewFormTop() {
  return (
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
  );
}
