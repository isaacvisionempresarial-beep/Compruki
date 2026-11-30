"use client";

import { startTransition, type Dispatch, type SetStateAction } from "react";
import {
  fillInboxQuickReply,
  orderStatusQuickReply,
  QUICK_REPLY_CATEGORIES,
  type InboxQuickReply,
  type QuickReplyCategory,
} from "@/lib/inbox-quick-replies";
import { cx } from "@/lib/cx";
import { inboxBtn as btn, inboxCtrl as ctrl } from "@/lib/inbox-shared";
import type { PhoneOrderChip } from "@/lib/crm-contacts";
import type { InboxConversation } from "@/server/whatsapp-inbox";

type ActionFn = (payload: FormData) => void;

export function InboxComposerQuickReplies({
  active,
  drafting,
  draftAction,
  maybeSignalTyping,
  shownOrders,
  setDraft,
  quickCategory,
  setQuickCategory,
  quickReplyId,
  setQuickReplyId,
  quickReplies,
}: {
  active: InboxConversation;
  drafting: boolean;
  draftAction: ActionFn;
  maybeSignalTyping: () => void;
  shownOrders: PhoneOrderChip[];
  setDraft: Dispatch<SetStateAction<string>>;
  quickCategory: QuickReplyCategory | "";
  setQuickCategory: Dispatch<SetStateAction<QuickReplyCategory | "">>;
  quickReplyId: string;
  setQuickReplyId: Dispatch<SetStateAction<string>>;
  quickReplies: InboxQuickReply[];
}) {
  return (
    <div className="flex min-w-0 flex-wrap items-center gap-1">
      <button
        type="button"
        disabled={drafting}
        className={btn}
        title="AG-07: arma un borrador (IA o plantilla). No envía solo."
        onClick={() => {
          maybeSignalTyping();
          const fd = new FormData();
          fd.set("conversationId", active.id);
          startTransition(() => {
            draftAction(fd);
          });
        }}
      >
        {drafting ? "…" : "Borrador AG-07"}
      </button>
      {shownOrders[0] ? (
        <button
          type="button"
          className={btn}
          title={orderStatusQuickReply(shownOrders[0], active.contactName || "")}
          onClick={() => {
            setDraft(orderStatusQuickReply(shownOrders[0]!, active.contactName || ""));
            maybeSignalTyping();
          }}
        >
          Estado pedido
        </button>
      ) : null}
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
    </div>
  );
}