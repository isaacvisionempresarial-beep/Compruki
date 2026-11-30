"use client";

import type { Dispatch, SetStateAction } from "react";
import { cx } from "@/lib/cx";
import { outboundAuthor } from "@/lib/inbox-shared";
import type { InboxMessage } from "@/server/whatsapp-inbox";
import { InboxThreadMessageMedia } from "@/components/panel/inbox-thread-message-media";

export function InboxThreadMessageBubble({
  msg,
  brokenMediaIds,
  setBrokenMediaIds,
  copyMessageBody,
  copiedMsgId,
  deliveryMark,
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
}) {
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
      {author ? (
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
      ) : null}
      <InboxThreadMessageMedia msg={msg} brokenMediaIds={brokenMediaIds} setBrokenMediaIds={setBrokenMediaIds} />
      <p className="whitespace-pre-wrap">{msg.body}</p>
      {failed && msg.deliveryDetail ? (
        <p className="mt-1 text-[11px] leading-4 text-[#fecaca]">{msg.deliveryDetail}</p>
      ) : null}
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
    </button>
  );
}