import type { InboxThreadMessagesProps } from "@/components/panel/inbox-thread-messages-props";

export type InboxThreadMessagesListProps = Pick<
  InboxThreadMessagesProps,
  | "threadQuery"
  | "messages"
  | "threadMessages"
  | "brokenMediaIds"
  | "setBrokenMediaIds"
  | "copyMessageBody"
  | "copiedMsgId"
  | "deliveryMark"
  | "withinCustomerWindow"
  | "setDraft"
  | "composerRef"
>;