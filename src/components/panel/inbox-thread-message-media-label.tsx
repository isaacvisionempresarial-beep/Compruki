"use client";

import { cx } from "@/lib/cx";
import { outboundAuthor } from "@/lib/inbox-shared";
import type { InboxMessage } from "@/server/whatsapp-inbox";

export function InboxThreadMessageMediaLabel({ msg, mediaLabel }: { msg: InboxMessage; mediaLabel: string | null }) {
  const author = msg.direction === "outbound" ? outboundAuthor(msg.createdBy) : null;
  if (!mediaLabel) return null;
  return <p className={cx("mb-0.5 text-[10px] font-bold tracking-wide uppercase", msg.direction === "outbound" ? (author?.kind === "bot" ? "text-canvas/65" : "text-on-dark/70") : "text-muted")}>{mediaLabel}</p>;
}
