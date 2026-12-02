"use client";

import { inboxMediaLabel } from "@/lib/inbox-quick-replies";
import { InboxThreadMediaImage, InboxThreadMediaPlayers } from "@/components/panel/inbox-thread-message-media-parts";
import { InboxThreadMessageMediaLabel } from "@/components/panel/inbox-thread-message-media-label";
import type { InboxThreadMessageMediaProps } from "@/components/panel/inbox-thread-message-media-props";

export function InboxThreadMessageMedia({ msg, brokenMediaIds, setBrokenMediaIds }: InboxThreadMessageMediaProps) {
  const mediaLabel = inboxMediaLabel(msg.messageType);

  return (
    <>
      <InboxThreadMessageMediaLabel msg={msg} mediaLabel={mediaLabel} />
      <InboxThreadMediaImage msg={msg} mediaLabel={mediaLabel} broken={Boolean(brokenMediaIds[msg.id])} setBrokenMediaIds={setBrokenMediaIds} /><InboxThreadMediaPlayers msg={msg} />
    </>
  );
}
