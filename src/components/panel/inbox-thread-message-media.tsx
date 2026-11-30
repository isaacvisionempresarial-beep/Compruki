"use client";

import type { Dispatch, SetStateAction } from "react";
import { inboxMediaLabel } from "@/lib/inbox-quick-replies";
import { cx } from "@/lib/cx";
import { outboundAuthor } from "@/lib/inbox-shared";
import type { InboxMessage } from "@/server/whatsapp-inbox";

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
      {msg.mediaId && (msg.messageType === "image" || msg.messageType === "sticker") ? (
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
            onError={() => setBrokenMediaIds((prev) => ({ ...prev, [msg.id]: true }))}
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
    </>
  );
}