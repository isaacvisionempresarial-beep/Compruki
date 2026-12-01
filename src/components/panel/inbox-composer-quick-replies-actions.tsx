"use client";

import { startTransition } from "react";
import { orderStatusQuickReply } from "@/lib/inbox-quick-replies";
import { inboxBtn as btn } from "@/lib/inbox-shared";
import type { InboxComposerQuickRepliesActionsProps } from "@/components/panel/inbox-composer-quick-replies-actions-props";

export function InboxComposerQuickRepliesActions({
  active,
  drafting,
  draftAction,
  maybeSignalTyping,
  shownOrders,
  setDraft,
}: InboxComposerQuickRepliesActionsProps) {
  return (
    <>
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
    </>
  );
}