"use client";

import type { Dispatch, SetStateAction } from "react";
import { subscribePanelPush } from "@/lib/panel-push";
import { inboxBtn as btn } from "@/lib/inbox-shared";

export function InboxScreenToolbarUtilitiesNotify({
  setNotifyOffer,
}: {
  setNotifyOffer: Dispatch<SetStateAction<boolean>>;
}) {
  return (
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
  );
}