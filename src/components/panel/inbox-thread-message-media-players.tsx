"use client";

import { cx } from "@/lib/cx";
import type { InboxMessage } from "@/server/whatsapp-inbox";

export function InboxThreadMediaPlayers({ msg }: { msg: InboxMessage }) {
  if (!msg.mediaId) return null;
  return (
    <>
      {msg.messageType === "audio" ? (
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
      {msg.messageType === "video" ? (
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
      {msg.messageType === "document" ? (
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
