"use client";

import { InboxScreenToolbarQueueReply } from "@/components/panel/inbox-screen-toolbar-queue-reply";
import { inboxBtn as btn, type InboxFilterId } from "@/lib/inbox-shared";
import type { InboxConversation } from "@/server/whatsapp-inbox";

export function InboxScreenToolbarQueue({
  navIsCrm,
  crmQueue,
  replyQueueForUi,
  filter,
  replyFilter,
  prevReply,
  openPrevReply,
  openNextReply,
  openNextCrm,
}: {
  navIsCrm: boolean;
  crmQueue: InboxConversation[];
  replyQueueForUi: InboxConversation[];
  filter: InboxFilterId;
  replyFilter: InboxFilterId;
  prevReply: InboxConversation | null;
  openPrevReply: () => void;
  openNextReply: () => void;
  openNextCrm: () => void;
}) {
  return (
    <div className="flex items-center gap-1">
      {!navIsCrm && crmQueue.length > 0 ? (
        <button
          type="button"
          className={btn}
          title="Cola de seguimientos CRM abiertos (vence → alta); te asigna si está libre"
          onClick={openNextCrm}
        >
          Sig. CRM
          {crmQueue.length > 1 ? ` (${crmQueue.length})` : ""}
        </button>
      ) : null}
      <InboxScreenToolbarQueueReply
        filter={filter}
        replyFilter={replyFilter}
        navIsCrm={navIsCrm}
        replyQueueForUi={replyQueueForUi}
        prevReply={prevReply}
        openPrevReply={openPrevReply}
        openNextReply={openNextReply}
      />
    </div>
  );
}
