"use client";

import {
  inboxToolbarNextLabel,
  inboxToolbarNextTitle,
  inboxToolbarPrevTitle,
} from "@/components/panel/inbox-screen-toolbar-queue-labels";
import { inboxBtn as btn, inboxBtnDark as btnDark, type InboxFilterId } from "@/lib/inbox-shared";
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
      {replyQueueForUi.length > 0 ? (
        <div className="flex items-center gap-1">
          <button
            type="button"
            className={btn}
            title={inboxToolbarPrevTitle(filter, replyFilter, navIsCrm)}
            disabled={!prevReply || replyQueueForUi.length < 2}
            onClick={openPrevReply}
          >
            Ant.
          </button>
          <button
            type="button"
            className={btnDark}
            title={inboxToolbarNextTitle(filter, replyFilter, navIsCrm)}
            onClick={openNextReply}
          >
            {inboxToolbarNextLabel(filter, navIsCrm, replyFilter)}
            {replyQueueForUi.length > 1 ? ` (${replyQueueForUi.length})` : ""}
          </button>
        </div>
      ) : null}
    </div>
  );
}