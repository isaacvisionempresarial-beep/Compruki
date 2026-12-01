"use client";

import { inboxBtn as btn } from "@/lib/inbox-shared";
import type { InboxConversation } from "@/server/whatsapp-inbox";

export function InboxScreenToolbarQueueCrmNext({
  crmQueue,
  openNextCrm,
}: {
  crmQueue: InboxConversation[];
  openNextCrm: () => void;
}) {
  return (
    <button
      type="button"
      className={btn}
      title="Cola de seguimientos CRM abiertos (vence → alta); te asigna si está libre"
      onClick={openNextCrm}
    >
      Sig. CRM
      {crmQueue.length > 1 ? ` (${crmQueue.length})` : ""}
    </button>
  );
}