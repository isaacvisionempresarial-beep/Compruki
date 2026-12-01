"use client";

import type { Dispatch, SetStateAction } from "react";
import {
  fillInboxQuickReply,
  QUICK_REPLY_CATEGORIES,
  type InboxQuickReply,
  type QuickReplyCategory,
} from "@/lib/inbox-quick-replies";
import { cx } from "@/lib/cx";
import { inboxCtrl as ctrl } from "@/lib/inbox-shared";
import type { InboxConversation } from "@/server/whatsapp-inbox";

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
    </>
  );
}