"use client";

import {
  QUICK_REPLY_CATEGORIES,
  type QuickReplyCategory,
} from "@/lib/inbox-quick-replies";
import { cx } from "@/lib/cx";
import { inboxCtrl as ctrl } from "@/lib/inbox-shared";
import type { InboxComposerQuickRepliesPicksProps } from "@/components/panel/inbox-composer-quick-replies-picks-props";

export function InboxComposerQuickRepliesPicksCategory({
  quickCategory,
  setQuickCategory,
  setQuickReplyId,
  quickReplies,
}: Pick<
  InboxComposerQuickRepliesPicksProps,
  "quickCategory" | "setQuickCategory" | "setQuickReplyId" | "quickReplies"
>) {
  return (
    <select
      value={quickCategory}
      aria-label="Categoría de respuesta rápida"
      title="Filtrar respuestas por categoría"
      className={cx(ctrl, "w-[7.5rem]")}
      onChange={(event) => {
        setQuickCategory(event.target.value as QuickReplyCategory | "");
        setQuickReplyId("");
      }}
    >
      <option value="">Categoría…</option>
      {QUICK_REPLY_CATEGORIES.filter((cat) =>
        quickReplies.some((item) => item.category === cat.id),
      ).map((cat) => (
        <option key={cat.id} value={cat.id}>
          {cat.label}
        </option>
      ))}
    </select>
  );
}