"use client";

import { InboxThreadMessages } from "@/components/panel/inbox-thread-messages";
import { InboxThreadTools } from "@/components/panel/inbox-thread-tools";
import type { InboxThreadActiveProps } from "@/components/panel/inbox-thread-props";

type Props = Pick<
  InboxThreadActiveProps,
  | "threadQuery"
  | "setThreadQuery"
  | "messages"
  | "threadMessages"
  | "failedCount"
  | "showFailed"
  | "setShowFailed"
  | "threadRef"
  | "brokenMediaIds"
  | "setBrokenMediaIds"
  | "copyMessageBody"
  | "copiedMsgId"
  | "deliveryMark"
  | "withinCustomerWindow"
  | "setDraft"
  | "composerRef"
>;

export function InboxThreadActiveMessages(props: Props) {
  const { threadQuery, setThreadQuery, messages, threadMessages, ...rest } = props;
  return (
    <>
      <InboxThreadTools
        threadQuery={threadQuery}
        setThreadQuery={setThreadQuery}
        messages={messages}
        threadMessages={threadMessages}
      />
      <InboxThreadMessages threadQuery={threadQuery} messages={messages} threadMessages={threadMessages} {...rest} />
    </>
  );
}