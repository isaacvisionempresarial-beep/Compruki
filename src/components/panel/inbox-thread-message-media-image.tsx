"use client";

import type { Dispatch, SetStateAction } from "react";
import { cx } from "@/lib/cx";
import type { InboxMessage } from "@/server/whatsapp-inbox";

export function InboxThreadMediaImage({
  msg,
  mediaLabel,
  broken,
  setBrokenMediaIds,
}: {
  msg: InboxMessage;
  mediaLabel: string | null;
  broken: boolean;
  setBrokenMediaIds: Dispatch<SetStateAction<Record<string, true>>>;
}) {
  if (!(msg.mediaId && (msg.messageType === "image" || msg.messageType === "sticker"))) return null;
  if (broken) {
    return (
      <p
        className={cx(
          "mb-1 text-[11px]",
          msg.direction === "outbound" ? "text-on-dark/70" : "text-muted",
        )}
      >
        Media no disponible (Meta lo borra ~7 días si no se abrió antes).
      </p>
    );
  }
  return (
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
  );
}
