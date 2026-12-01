"use client";

import { InboxScreenToolbarQueue } from "@/components/panel/inbox-screen-toolbar-queue";
import { InboxScreenToolbarTitle } from "@/components/panel/inbox-screen-toolbar-title";
import { InboxScreenToolbarUtilities } from "@/components/panel/inbox-screen-toolbar-utilities";
import type { Dispatch, SetStateAction } from "react";
import { type InboxFilterId } from "@/lib/inbox-shared";
import type { InboxConversation } from "@/server/whatsapp-inbox";

export function InboxScreenToolbar({
  roleLabel,
  navIsCrm,
  crmQueue,
  replyQueueForUi,
  filter,
  replyFilter,
  prevReply,
  openPrevReply,
  openNextReply,
  openNextCrm,
  chimeMuted,
  setChimeMuted,
  notifyOffer,
  setNotifyOffer,
}: {
  roleLabel: string;
  navIsCrm: boolean;
  crmQueue: InboxConversation[];
  replyQueueForUi: InboxConversation[];
  filter: InboxFilterId;
  replyFilter: InboxFilterId;
  prevReply: InboxConversation | null;
  openPrevReply: () => void;
  openNextReply: () => void;
  openNextCrm: () => void;
  chimeMuted: boolean;
  setChimeMuted: Dispatch<SetStateAction<boolean>>;
  notifyOffer: boolean;
  setNotifyOffer: Dispatch<SetStateAction<boolean>>;
}) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-2">
      <InboxScreenToolbarTitle roleLabel={roleLabel} />
      <div className="flex flex-wrap items-center justify-end gap-1.5">
        <InboxScreenToolbarQueue
          navIsCrm={navIsCrm}
          crmQueue={crmQueue}
          replyQueueForUi={replyQueueForUi}
          filter={filter}
          replyFilter={replyFilter}
          prevReply={prevReply}
          openPrevReply={openPrevReply}
          openNextReply={openNextReply}
          openNextCrm={openNextCrm}
        />
        <InboxScreenToolbarUtilities
          chimeMuted={chimeMuted}
          setChimeMuted={setChimeMuted}
          notifyOffer={notifyOffer}
          setNotifyOffer={setNotifyOffer}
        />
      </div>
    </div>
  );
}