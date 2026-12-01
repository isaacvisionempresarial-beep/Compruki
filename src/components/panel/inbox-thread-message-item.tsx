"use client";

import { cx } from "@/lib/cx";
import { InboxThreadMessageBubble } from "@/components/panel/inbox-thread-message-bubble";
import { InboxThreadMessageItemRetry } from "@/components/panel/inbox-thread-message-item-retry";
import type { InboxThreadMessageItemProps } from "@/components/panel/inbox-thread-message-item-props";

export function InboxThreadMessageItem({
  msg,
  brokenMediaIds,
  setBrokenMediaIds,
  copyMessageBody,
  copiedMsgId,
  deliveryMark,
  withinCustomerWindow,
  setDraft,
  composerRef,
}: InboxThreadMessageItemProps) {
  const failed = msg.direction === "outbound" && msg.deliveryStatus === "failed";
  const bubble = (
    <InboxThreadMessageBubble
      msg={msg}
      brokenMediaIds={brokenMediaIds}
      setBrokenMediaIds={setBrokenMediaIds}
      copyMessageBody={copyMessageBody}
      copiedMsgId={copiedMsgId}
      deliveryMark={deliveryMark}
    />
  );
  if (!failed) {
    return (
      <div
        className={cx(
          "max-w-[min(88%,26rem)]",
          msg.direction === "outbound" ? "ml-auto" : "mr-auto",
        )}
      >
        {bubble}
      </div>
    );
  }
  return (
    <div className="ml-auto flex max-w-[min(88%,26rem)] flex-col items-end gap-1">
      {bubble}
      <InboxThreadMessageItemRetry
        msg={msg}
        withinCustomerWindow={withinCustomerWindow}
        setDraft={setDraft}
        composerRef={composerRef}
      />
    </div>
  );
}
