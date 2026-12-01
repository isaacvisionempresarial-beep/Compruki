import type { Dispatch, RefObject, SetStateAction } from "react";
import type { InboxMessage } from "@/server/whatsapp-inbox";

export type InboxThreadMessageItemProps = {
  msg: InboxMessage;
  brokenMediaIds: Record<string, true>;
  setBrokenMediaIds: Dispatch<SetStateAction<Record<string, true>>>;
  copyMessageBody: (messageId: string, body: string) => void | Promise<void>;
  copiedMsgId: string | null;
  deliveryMark: (
    status: string,
    outbound: boolean,
    detail?: string,
  ) => { text: string; title: string; className: string } | null;
  withinCustomerWindow: boolean;
  setDraft: Dispatch<SetStateAction<string>>;
  composerRef: RefObject<HTMLTextAreaElement | null>;
};
