"use client";

import Link from "next/link";
import type { Dispatch, SetStateAction } from "react";
import { setInboxArrivalChimeMuted } from "@/lib/inbox-arrival-chime";
import { inboxBtn as btn } from "@/lib/inbox-shared";
import { subscribePanelPush } from "@/lib/panel-push";

export function InboxScreenToolbarUtilities({
  chimeMuted,
  setChimeMuted,
  notifyOffer,
  setNotifyOffer,
}: {
  chimeMuted: boolean;
  setChimeMuted: Dispatch<SetStateAction<boolean>>;
  notifyOffer: boolean;
  setNotifyOffer: Dispatch<SetStateAction<boolean>>;
}) {
  return (
    <div className="flex items-center gap-1 border-l border-line pl-1.5">
      <button
        type="button"
        className={btn}
        title={
          chimeMuted
            ? "Activar pitido al llegar un mensaje"
            : "Silenciar pitido al llegar un mensaje"
        }
        aria-pressed={chimeMuted}
        onClick={() => {
          const next = !chimeMuted;
          setChimeMuted(next);
          setInboxArrivalChimeMuted(next);
        }}
      >
        {chimeMuted ? "Mute" : "Sonido"}
      </button>
      {notifyOffer ? (
        <button
          type="button"
          className={btn}
          title="Activar avisos push (WhatsApp, pedidos, incidencias) aunque el panel esté cerrado"
          onClick={() => {
            void subscribePanelPush().then((result) => {
              setNotifyOffer(
                typeof Notification !== "undefined" && Notification.permission === "default",
              );
              if (!result.ok && typeof Notification !== "undefined") {
                setNotifyOffer(Notification.permission === "default");
              }
            });
          }}
        >
          Avisos
        </button>
      ) : null}
      <Link href="/panel/whatsapp" className={btn} title="Conexión Meta WhatsApp">
        Meta
      </Link>
    </div>
  );
}