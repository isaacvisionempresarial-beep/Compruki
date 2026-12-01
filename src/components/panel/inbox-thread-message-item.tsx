"use client";

import type { Dispatch, RefObject, SetStateAction } from "react";
import { cx } from "@/lib/cx";
import type { InboxMessage } from "@/server/whatsapp-inbox";
import { InboxThreadMessageBubble } from "@/components/panel/inbox-thread-message-bubble";
import { InboxThreadMessageItemRetry } from "@/components/panel/inbox-thread-message-item-retry";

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
}: {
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
}) {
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
