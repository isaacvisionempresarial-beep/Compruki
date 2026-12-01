import {
  inboxToolbarNextLabel,
  inboxToolbarNextTitle,
  inboxToolbarPrevTitle,
} from "@/components/panel/inbox-screen-toolbar-queue-labels";
import { inboxBtn as btn, inboxBtnDark as btnDark, type InboxFilterId } from "@/lib/inbox-shared";
import type { InboxConversation } from "@/server/whatsapp-inbox";

export function InboxScreenToolbarQueueReply({
  filter,
  replyFilter,
  navIsCrm,
  replyQueueForUi,
  prevReply,
  openPrevReply,
  openNextReply,
}: {
  filter: InboxFilterId;
  replyFilter: InboxFilterId;
  navIsCrm: boolean;
  replyQueueForUi: InboxConversation[];
  prevReply: InboxConversation | null;
  openPrevReply: () => void;
  openNextReply: () => void;
}) {
  if (replyQueueForUi.length === 0) return null;
  return (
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
  );
}
