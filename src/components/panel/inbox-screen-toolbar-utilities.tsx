"use client";

import Link from "next/link";
import { setInboxArrivalChimeMuted } from "@/lib/inbox-arrival-chime";
import { inboxBtn as btn } from "@/lib/inbox-shared";
import { InboxScreenToolbarUtilitiesNotify } from "@/components/panel/inbox-screen-toolbar-utilities-notify";
import type { InboxScreenToolbarUtilitiesProps } from "@/components/panel/inbox-screen-toolbar-utilities-props";

export function InboxScreenToolbarUtilities({
  chimeMuted,
  setChimeMuted,
  notifyOffer,
  setNotifyOffer,
}: InboxScreenToolbarUtilitiesProps) {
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
      {notifyOffer ? <InboxScreenToolbarUtilitiesNotify setNotifyOffer={setNotifyOffer} /> : null}
      <Link href="/panel/whatsapp" className={btn} title="Conexión Meta WhatsApp">
        Meta
      </Link>
    </div>
  );
}