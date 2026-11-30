"use client";

import type { Dispatch, RefObject, SetStateAction } from "react";
import { inboxMediaLabel } from "@/lib/inbox-quick-replies";
import { cx } from "@/lib/cx";
import { inboxBtn as btn, outboundAuthor } from "@/lib/inbox-shared";
import type { InboxMessage } from "@/server/whatsapp-inbox";

export function InboxThreadMessages({
  threadRef,
  threadQuery,
  messages,
  threadMessages,
  failedCount,
  showFailed,
  setShowFailed,
  brokenMediaIds,
  setBrokenMediaIds,
  copyMessageBody,
  copiedMsgId,
  deliveryMark,
  withinCustomerWindow,
  setDraft,
  composerRef,
}: {
  threadRef: RefObject<HTMLDivElement | null>;
  threadQuery: string;
  messages: InboxMessage[];
  threadMessages: InboxMessage[];
  failedCount: number;
  showFailed: boolean;
  setShowFailed: Dispatch<SetStateAction<boolean>>;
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
  return (
    <div
      ref={threadRef}
      className="min-h-0 flex-1 space-y-1.5 overflow-y-auto bg-canvas/40 px-2.5 py-2.5"
    >
      {failedCount > 0 ? (
        <button
          type="button"
          className="text-[11px] font-semibold text-muted hover:text-ink"
          onClick={() => setShowFailed((value) => !value)}
        >
          {showFailed
            ? "Ocultar mensajes fallidos"
            : `Mostrar ${failedCount} fallido(s)`}
        </button>
      ) : null}
      {threadMessages.length === 0 ? (
        <p className="text-xs text-muted">
          {threadQuery.trim()
            ? "Nada coincide en este hilo."
            : messages.length > 0
              ? "Solo hay fallidos ocultos. Muestra fallidos o envía una plantilla."
              : "Sin mensajes. Escribe abajo o manda una plantilla."}
        </p>
      ) : (
        threadMessages.map((msg) => {
          const failed = msg.direction === "outbound" && msg.deliveryStatus === "failed";
          const author =
            msg.direction === "outbound" ? outboundAuthor(msg.createdBy) : null;
          const mark = deliveryMark(
            msg.deliveryStatus,
            msg.direction === "outbound",
            msg.deliveryDetail,
          );
          const mediaLabel = inboxMediaLabel(msg.messageType);
          const copied = copiedMsgId === msg.id;
          const bubble = (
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
              {msg.mediaId &&
              (msg.messageType === "image" || msg.messageType === "sticker") ? (
                brokenMediaIds[msg.id] ? (
                  <p
                    className={cx(
                      "mb-1 text-[11px]",
                      msg.direction === "outbound" ? "text-on-dark/70" : "text-muted",
                    )}
                  >
                    Media no disponible (Meta lo borra ~7 días si no se abrió antes).
                  </p>
                ) : (
                  // Proxy autenticado (cache local + Meta); next/image no aplica aquí.
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={`/panel/inbox/media/${msg.id}`}
                    alt={msg.body || mediaLabel || "Media"}
                    className="mb-1 max-h-56 w-full cursor-zoom-in rounded-[8px] object-contain bg-black/10"
                    loading="lazy"
                    title="Abrir tamaño completo"
                    onClick={(event) => {
                      event.stopPropagation();
                      window.open(`/panel/inbox/media/${msg.id}`, "_blank", "noopener,noreferrer");
                    }}
                    onError={() =>
                      setBrokenMediaIds((prev) => ({ ...prev, [msg.id]: true }))
                    }
                  />
                )
              ) : null}
              {msg.mediaId && msg.messageType === "audio" ? (
                <audio
                  controls
                  preload="none"
                  className="mb-1 w-full"
                  src={`/panel/inbox/media/${msg.id}`}
                  onClick={(event) => event.stopPropagation()}
                >
                  Audio
                </audio>
              ) : null}
              {msg.mediaId && msg.messageType === "video" ? (
                <video
                  controls
                  preload="none"
                  className="mb-1 max-h-56 w-full rounded-[8px] bg-black/10"
                  src={`/panel/inbox/media/${msg.id}`}
                  onClick={(event) => event.stopPropagation()}
                >
                  Video
                </video>
              ) : null}
              {msg.mediaId && msg.messageType === "document" ? (
                <a
                  href={`/panel/inbox/media/${msg.id}`}
                  target="_blank"
                  rel="noreferrer"
                  className={cx(
                    "mb-1 inline-flex text-[11px] font-semibold underline",
                    msg.direction === "outbound" ? "text-on-dark/90" : "text-accent-strong",
                  )}
                  onClick={(event) => event.stopPropagation()}
                >
                  Abrir archivo
                </a>
              ) : null}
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
                  <span
                    className={cx("font-semibold tracking-tight", mark.className)}
                    title={mark.title}
                  >
                    {mark.text}
                  </span>
                ) : null}
              </p>
            </button>
          );
          if (!failed) {
            return (
              <div
                key={msg.id}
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
            <div key={msg.id} className="ml-auto flex max-w-[min(88%,26rem)] flex-col items-end gap-1">
              {bubble}
              {withinCustomerWindow && msg.body.trim() ? (
                <button
                  type="button"
                  className={btn}
                  title="Poner el texto fallido en el composer para reenviar"
                  onClick={() => {
                    setDraft(msg.body);
                    window.requestAnimationFrame(() => {
                      composerRef.current?.focus({ preventScroll: true });
                    });
                  }}
                >
                  Reenviar
                </button>
              ) : (
                <p className="text-[10px] text-muted">
                  Ventana cerrada: usa plantilla Meta para reintentar.
                </p>
              )}
            </div>
          );
        })
      )}
    </div>
  );
}