"use client";

import { cx } from "@/lib/cx";
import { outboundAuthor } from "@/lib/inbox-shared";
import type { InboxMessage } from "@/server/whatsapp-inbox";

export function InboxThreadMessageBubbleFooter({
  msg,
  copied,
  mark,
}: {
  msg: InboxMessage;
  copied: boolean;
  mark: { text: string; title: string; className: string } | null;
}) {
  const author = msg.direction === "outbound" ? outboundAuthor(msg.createdBy) : null;

  return (
    <p
      className={cx(
        "mt-0.5 flex items-center gap-1 text-[9px]",
        msg.direction === "outbound"
          ? author?.kind === "bot"
            ? "justify-end text-canvas/60"
            : "justify-end text-on-dark/65"
          : "text-muted",
      )}
    >
      <span>
        {copied
          ? "Copiado"
          : new Date(msg.createdAt).toLocaleString("es-CO", {
              day: "2-digit",
              month: "2-digit",
              hour: "2-digit",
              minute: "2-digit",
            })}
      </span>
      {!copied && mark ? (
        <span className={cx("font-semibold tracking-tight", mark.className)} title={mark.title}>
          {mark.text}
        </span>
      ) : null}
    </p>
  );
}
