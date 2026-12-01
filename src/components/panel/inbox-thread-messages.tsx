"use client";

import { InboxThreadMessagesFailedToggle } from "@/components/panel/inbox-thread-messages-failed-toggle";
import { InboxThreadMessagesList } from "@/components/panel/inbox-thread-messages-list";
import type { InboxThreadMessagesProps } from "@/components/panel/inbox-thread-messages-props";

export function InboxThreadMessages({
  threadRef,
  threadQuery,
  messages,
  threadMessages,
  failedCount,
  showFailed,
  setShowFailed,
  brokenMediaIds,
  setBrokenMediaIds,
  copyMessageBody,
  copiedMsgId,
  deliveryMark,
  withinCustomerWindow,
  setDraft,
  composerRef,
}: InboxThreadMessagesProps) {
  return (
    <div
      ref={threadRef}
      className="min-h-0 flex-1 space-y-1.5 overflow-y-auto bg-canvas/40 px-2.5 py-2.5"
    >
      <InboxThreadMessagesFailedToggle
        failedCount={failedCount}
        showFailed={showFailed}
        setShowFailed={setShowFailed}
      />
      <InboxThreadMessagesList
        threadQuery={threadQuery}
        messages={messages}
        threadMessages={threadMessages}
        brokenMediaIds={brokenMediaIds}
        setBrokenMediaIds={setBrokenMediaIds}
        copyMessageBody={copyMessageBody}
        copiedMsgId={copiedMsgId}
        deliveryMark={deliveryMark}
        withinCustomerWindow={withinCustomerWindow}
        setDraft={setDraft}
        composerRef={composerRef}
      />
    </div>
  );
}