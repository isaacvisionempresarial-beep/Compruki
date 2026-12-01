"use client";

import { cx } from "@/lib/cx";
import { outboundAuthor } from "@/lib/inbox-shared";
import type { InboxMessage } from "@/server/whatsapp-inbox";

export function InboxThreadMessageBubbleAuthor({ msg }: { msg: InboxMessage }) {
  const failed = msg.direction === "outbound" && msg.deliveryStatus === "failed";
  const author = msg.direction === "outbound" ? outboundAuthor(msg.createdBy) : null;
  if (!author) return null;

  return (
    <p
      className={cx(
        "mb-0.5 text-[9px] font-bold tracking-wide uppercase",
        failed ? "text-on-dark/70" : "text-canvas/70",
      )}
      title={
        author.kind === "bot"
          ? "Respuesta automática del bot"
          : author.kind === "human"
            ? `Enviado por ${msg.createdBy.trim()}`
            : "Enviado desde el panel"
      }
    >
      {author.kind === "bot"
        ? "Bot"
        : author.kind === "human"
          ? `Humano · ${author.label}`
          : "Equipo"}
    </p>
  );
}

export { InboxThreadMessageBubbleFooter } from "@/components/panel/inbox-thread-message-bubble-meta-footer";
