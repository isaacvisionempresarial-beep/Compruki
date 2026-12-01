"use client";

import { InboxScreenToolbarQueueCrmNext } from "@/components/panel/inbox-screen-toolbar-queue-crm-next";
import { InboxScreenToolbarQueueReply } from "@/components/panel/inbox-screen-toolbar-queue-reply";
import type { InboxScreenToolbarQueueProps } from "@/components/panel/inbox-screen-toolbar-queue-props";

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
}: InboxScreenToolbarQueueProps) {
  return (
    <div className="flex items-center gap-1">
      {!navIsCrm && crmQueue.length > 0 ? (
        <InboxScreenToolbarQueueCrmNext crmQueue={crmQueue} openNextCrm={openNextCrm} />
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