"use client";

import { startTransition } from "react";
import { orderStatusQuickReply } from "@/lib/inbox-quick-replies";
import { inboxBtn as btn } from "@/lib/inbox-shared";
import type { PhoneOrderChip } from "@/lib/crm-contacts";
import type { Dispatch, SetStateAction } from "react";
import type { InboxConversation } from "@/server/whatsapp-inbox";

type ActionFn = (payload: FormData) => void;

export function InboxComposerQuickRepliesActions({
  active,
  drafting,
  draftAction,
  maybeSignalTyping,
  shownOrders,
  setDraft,
}: {
  active: InboxConversation;
  drafting: boolean;
  draftAction: ActionFn;
  maybeSignalTyping: () => void;
  shownOrders: PhoneOrderChip[];
  setDraft: Dispatch<SetStateAction<string>>;
}) {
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