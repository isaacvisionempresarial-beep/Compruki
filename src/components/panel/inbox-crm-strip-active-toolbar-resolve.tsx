"use client";

import type { PhoneFollowupChip } from "@/lib/crm-contacts";
import { inboxBtn as btn, inboxBtnDark as btnDark } from "@/lib/inbox-shared";
import type { InboxConversation } from "@/server/whatsapp-inbox";

type ActionFn = (payload: FormData) => void;

export function InboxCrmStripActiveToolbarResolve({
  active,
  activeFollowup,
  resolveFollowAction,
  resolvingFollow,
}: {
  active: InboxConversation | null;
  activeFollowup: PhoneFollowupChip;
  resolveFollowAction: ActionFn;
  resolvingFollow: boolean;
}) {
  return (
    <form action={resolveFollowAction} className="ml-auto flex shrink-0 items-center gap-1">
      <input type="hidden" name="conversationId" value={active?.id || ""} />
      <input type="hidden" name="followupId" value={activeFollowup.id} />
      <button
        type="submit"
        name="status"
        value="done"
        disabled={resolvingFollow}
        className={btnDark}
        title="Marcar hecho (tecla H)"
      >
        {resolvingFollow ? "…" : "Hecho"}
      </button>
      <button
        type="submit"
        name="status"
        value="dismissed"
        disabled={resolvingFollow}
        className={btn}
        title="Descartar (tecla D)"
        aria-label="Descartar seguimiento"
      >
        ×
      </button>
    </form>
  );
}