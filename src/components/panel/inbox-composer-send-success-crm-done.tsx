"use client";

import { startTransition } from "react";
import { inboxBtnDark as btnDark } from "@/lib/inbox-shared";
import type { PhoneFollowupChip } from "@/lib/crm-contacts";
import type { InboxConversation } from "@/server/whatsapp-inbox";

type ActionFn = (payload: FormData) => void;

export function InboxComposerSendSuccessCrmDone({
  active,
  activeFollowup,
  resolvingFollow,
  resolveFollowAction,
}: {
  active: InboxConversation;
  activeFollowup: PhoneFollowupChip;
  resolvingFollow: boolean;
  resolveFollowAction: ActionFn;
}) {
  return (
    <button
      type="button"
      className={btnDark}
      title="Marcar seguimiento hecho (tecla H)"
      disabled={resolvingFollow}
      onClick={() => {
        if (!active?.id || !activeFollowup || resolvingFollow) return;
        const fd = new FormData();
        fd.set("conversationId", active.id);
        fd.set("followupId", activeFollowup.id);
        fd.set("status", "done");
        startTransition(() => {
          resolveFollowAction(fd);
        });
      }}
    >
      {resolvingFollow ? "…" : "Hecho"}
    </button>
  );
}
