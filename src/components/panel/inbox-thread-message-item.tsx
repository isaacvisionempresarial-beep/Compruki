"use client";

import { cx } from "@/lib/cx";
import { InboxThreadMessageBubble } from "@/components/panel/inbox-thread-message-bubble";
import { InboxThreadMessageItemFailed } from "@/components/panel/inbox-thread-message-item-failed";
import type { InboxThreadMessageItemProps } from "@/components/panel/inbox-thread-message-item-props";

export function InboxThreadMessageItem(props: InboxThreadMessageItemProps) {
  const failed = props.msg.direction === "outbound" && props.msg.deliveryStatus === "failed";
  const bubble = (
    <InboxThreadMessageBubble
      msg={props.msg}
      brokenMediaIds={props.brokenMediaIds}
      setBrokenMediaIds={props.setBrokenMediaIds}
      copyMessageBody={props.copyMessageBody}
      copiedMsgId={props.copiedMsgId}
      deliveryMark={props.deliveryMark}
    />
  );
  if (!failed) {
    return (
      <div
        className={cx(
          "max-w-[min(88%,26rem)]",
          props.msg.direction === "outbound" ? "ml-auto" : "mr-auto",
        )}
      >
        {bubble}
      </div>
    );
  }
  return <InboxThreadMessageItemFailed {...props} />;
}