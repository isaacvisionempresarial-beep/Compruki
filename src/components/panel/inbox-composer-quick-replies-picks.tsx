"use client";

import type { Dispatch, SetStateAction } from "react";
import {
  QUICK_REPLY_CATEGORIES,
  type InboxQuickReply,
  type QuickReplyCategory,
} from "@/lib/inbox-quick-replies";
import { cx } from "@/lib/cx";
import { inboxCtrl as ctrl } from "@/lib/inbox-shared";
import type { InboxConversation } from "@/server/whatsapp-inbox";
import { InboxComposerQuickRepliesPicksReply } from "@/components/panel/inbox-composer-quick-replies-picks-reply";

export function InboxComposerQuickRepliesPicks({
  active,
  maybeSignalTyping,
  setDraft,
  quickCategory,
  setQuickCategory,
  quickReplyId,
  setQuickReplyId,
  quickReplies,
}: {
  active: InboxConversation;
  maybeSignalTyping: () => void;
  setDraft: Dispatch<SetStateAction<string>>;
  quickCategory: QuickReplyCategory | "";
  setQuickCategory: Dispatch<SetStateAction<QuickReplyCategory | "">>;
  quickReplyId: string;
  setQuickReplyId: Dispatch<SetStateAction<string>>;
  quickReplies: InboxQuickReply[];
}) {
  return (
    <>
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
      <InboxComposerQuickRepliesPicksReply
        active={active}
        maybeSignalTyping={maybeSignalTyping}
        setDraft={setDraft}
        quickCategory={quickCategory}
        quickReplyId={quickReplyId}
        setQuickReplyId={setQuickReplyId}
        quickReplies={quickReplies}
      />
    </>
  );
}
