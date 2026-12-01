"use client";

import { QUICK_REPLY_CATEGORIES } from "@/lib/inbox-quick-replies";
import type { QuickReplyRow } from "@/components/panel/quick-replies-panel-shared";
import {
  quickRepliesArea as area,
  quickRepliesCtrl as ctrl,
} from "@/components/panel/quick-replies-panel-shared";

export function QuickRepliesPanelRowEditFields({ entry }: { entry: QuickReplyRow }) {
  return (
    <>
      <div className="grid gap-1.5 sm:grid-cols-3">
        <select name="category" defaultValue={entry.category} className={ctrl}>
          {QUICK_REPLY_CATEGORIES.map((cat) => (
            <option key={cat.id} value={cat.id}>
              {cat.label}
            </option>
          ))}
        </select>
        <input name="label" required maxLength={80} defaultValue={entry.label} className={ctrl} />
        <input name="sortOrder" type="number" defaultValue={entry.sortOrder} className={ctrl} />
      </div>
      <textarea
        name="body"
        required
        maxLength={1200}
        rows={2}
        defaultValue={entry.text}
        className={area}
      />
    </>
  );
}