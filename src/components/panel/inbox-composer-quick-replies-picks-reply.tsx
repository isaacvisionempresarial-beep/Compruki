"use client";

import type { Dispatch, SetStateAction } from "react";
import {
  fillInboxQuickReply,
  type InboxQuickReply,
  type QuickReplyCategory,
} from "@/lib/inbox-quick-replies";
import { cx } from "@/lib/cx";
import { inboxCtrl as ctrl } from "@/lib/inbox-shared";
import type { InboxConversation } from "@/server/whatsapp-inbox";

export function InboxComposerQuickRepliesPicksReply({
  active,
  maybeSignalTyping,
  setDraft,
  quickCategory,
  quickReplyId,
  setQuickReplyId,
  quickReplies,
}: {
  active: InboxConversation;
  maybeSignalTyping: () => void;
  setDraft: Dispatch<SetStateAction<string>>;
  quickCategory: QuickReplyCategory | "";
  quickReplyId: string;
  setQuickReplyId: Dispatch<SetStateAction<string>>;
  quickReplies: InboxQuickReply[];
}) {
  return (
    <select
      value={quickReplyId}
      aria-label="Respuesta rápida"
      title="Elige una respuesta para pegarla en el mensaje"
      disabled={!quickCategory}
      className={cx(ctrl, "min-w-0 flex-1 basis-[10rem]")}
      onChange={(event) => {
        const id = event.target.value;
        setQuickReplyId(id);
        const item = quickReplies.find((row) => row.id === id);
        if (!item) return;
        setDraft(fillInboxQuickReply(item.text, active.contactName || ""));
        maybeSignalTyping();
      }}
    >
      <option value="">{quickCategory ? "Respuesta…" : "Elige categoría"}</option>
      {quickReplies
        .filter((item) => !quickCategory || item.category === quickCategory)
        .map((item) => (
          <option key={item.id} value={item.id}>
            {item.label}
          </option>
        ))}
    </select>
  );
}
