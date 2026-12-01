"use client";

import {
  InboxThreadMessageBubbleAuthor,
  InboxThreadMessageBubbleFooter,
} from "@/components/panel/inbox-thread-message-bubble-meta";
import type { InboxThreadMessageBubbleProps } from "@/components/panel/inbox-thread-message-bubble-types";
import { InboxThreadMessageMedia } from "@/components/panel/inbox-thread-message-media";
import { cx } from "@/lib/cx";
import { outboundAuthor } from "@/lib/inbox-shared";

export type { InboxThreadMessageBubbleProps } from "@/components/panel/inbox-thread-message-bubble-types";

export function InboxThreadMessageBubble({
  msg,
  brokenMediaIds,
  setBrokenMediaIds,
  copyMessageBody,
  copiedMsgId,
  deliveryMark,
}: InboxThreadMessageBubbleProps) {
  const failed = msg.direction === "outbound" && msg.deliveryStatus === "failed";
  const author = msg.direction === "outbound" ? outboundAuthor(msg.createdBy) : null;
  const mark = deliveryMark(msg.deliveryStatus, msg.direction === "outbound", msg.deliveryDetail);
  const copied = copiedMsgId === msg.id;

  return (
    <button
      type="button"
      className={cx(
        "block w-full max-w-[min(88%,26rem)] rounded-[10px] px-2.5 py-1.5 text-left text-[13px] leading-snug",
        msg.direction === "outbound"
          ? failed
            ? "bg-[#7f1d1d] text-on-dark"
            : author?.kind === "bot"
              ? "bg-ink text-canvas"
              : "bg-primary text-on-dark"
          : "bg-card text-ink shadow-[0_0_0_1px_var(--color-line)]",
      )}
      title={copied ? "Copiado" : "Clic para copiar"}
      onClick={() => void copyMessageBody(msg.id, msg.body)}
    >
      <InboxThreadMessageBubbleAuthor msg={msg} />
      <InboxThreadMessageMedia msg={msg} brokenMediaIds={brokenMediaIds} setBrokenMediaIds={setBrokenMediaIds} />
      <p className="whitespace-pre-wrap">{msg.body}</p>
      {failed && msg.deliveryDetail ? (
        <p className="mt-1 text-[11px] leading-4 text-[#fecaca]">{msg.deliveryDetail}</p>
      ) : null}
      <InboxThreadMessageBubbleFooter msg={msg} copied={copied} mark={mark} />
    </button>
  );
}
