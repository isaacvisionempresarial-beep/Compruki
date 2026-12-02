import type { Dispatch, SetStateAction } from "react";
import type { InboxArrivalNotice } from "@/components/panel/use-inbox-arrival";

export type UseInboxScreenActiveThreadUiEphemeral = {
  phoneCopied: boolean; setPhoneCopied: Dispatch<SetStateAction<boolean>>;
  copiedMsgId: string | null; setCopiedMsgId: Dispatch<SetStateAction<string | null>>;
  brokenMediaIds: Record<string, true>; setBrokenMediaIds: Dispatch<SetStateAction<Record<string, true>>>;
  arrivalNotice: InboxArrivalNotice | null; setArrivalNotice: Dispatch<SetStateAction<InboxArrivalNotice | null>>;
};
