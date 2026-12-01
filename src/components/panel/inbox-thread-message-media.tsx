"use client";

import type { Dispatch, SetStateAction } from "react";
import { inboxMediaLabel } from "@/lib/inbox-quick-replies";
import { cx } from "@/lib/cx";
import { outboundAuthor } from "@/lib/inbox-shared";
import type { InboxMessage } from "@/server/whatsapp-inbox";
import {
  InboxThreadMediaImage,
  InboxThreadMediaPlayers,
} from "@/components/panel/inbox-thread-message-media-parts";

export function InboxThreadMessageMedia({
  msg,
  brokenMediaIds,
  setBrokenMediaIds,
}: {
  msg: InboxMessage;
  brokenMediaIds: Record<string, true>;
  setBrokenMediaIds: Dispatch<SetStateAction<Record<string, true>>>;
}) {
  const author = msg.direction === "outbound" ? outboundAuthor(msg.createdBy) : null;
  const mediaLabel = inboxMediaLabel(msg.messageType);

  return (
    <>
      {mediaLabel ? (
        <p
          className={cx(
            "mb-0.5 text-[10px] font-bold tracking-wide uppercase",
            msg.direction === "outbound"
              ? author?.kind === "bot"
                ? "text-canvas/65"
                : "text-on-dark/70"
              : "text-muted",
          )}
        >
          {mediaLabel}
        </p>
      ) : null}
      <InboxThreadMediaImage
        msg={msg}
        mediaLabel={mediaLabel}
        broken={Boolean(brokenMediaIds[msg.id])}
        setBrokenMediaIds={setBrokenMediaIds}
      />
      <InboxThreadMediaPlayers msg={msg} />
    </>
  );
}
