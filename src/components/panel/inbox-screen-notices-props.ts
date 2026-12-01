import type { Dispatch, SetStateAction } from "react";
import type { InboxFilterId } from "@/lib/inbox-shared";

export type InboxScreenNoticesProps = {
  feedbackError: string | null;
  feedbackOk: string | null;
  feedbackOkIsWarn: boolean;
  sendHasError: boolean;
  sendHasOk: boolean;
  queueNotice: string | null;
  setQueueNotice: Dispatch<SetStateAction<string | null>>;
  arrivalNotice: { id: string; name: string; preview: string } | null;
  setArrivalNotice: Dispatch<
    SetStateAction<{ id: string; name: string; preview: string } | null>
  >;
  setFilter: Dispatch<SetStateAction<InboxFilterId>>;
  openConversation: (conversationId: string, opts?: { claimIfFree?: boolean }) => void;
};