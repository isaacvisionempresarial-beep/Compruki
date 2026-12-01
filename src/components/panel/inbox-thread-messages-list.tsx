"use client";

import { InboxThreadMessageItem } from "@/components/panel/inbox-thread-message-item";
import { InboxThreadMessagesListEmpty } from "@/components/panel/inbox-thread-messages-list-empty";
import type { InboxThreadMessagesListProps } from "@/components/panel/inbox-thread-messages-list-props";

export function InboxThreadMessagesList({
  threadQuery,
  messages,
  threadMessages,
  brokenMediaIds,
  setBrokenMediaIds,
  copyMessageBody,
  copiedMsgId,
  deliveryMark,
  withinCustomerWindow,
  setDraft,
  composerRef,
}: InboxThreadMessagesListProps) {
  if (threadMessages.length === 0) {
    return <InboxThreadMessagesListEmpty threadQuery={threadQuery} messageCount={messages.length} />;
  }

  return (
    <>
      {threadMessages.map((msg) => (
        <InboxThreadMessageItem
          key={msg.id}
          msg={msg}
          brokenMediaIds={brokenMediaIds}
          setBrokenMediaIds={setBrokenMediaIds}
          copyMessageBody={copyMessageBody}
          copiedMsgId={copiedMsgId}
          deliveryMark={deliveryMark}
          withinCustomerWindow={withinCustomerWindow}
          setDraft={setDraft}
          composerRef={composerRef}
        />
      ))}
    </>
  );
}