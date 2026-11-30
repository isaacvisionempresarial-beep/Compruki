"use client";

import { inboxBtn as btn } from "@/lib/inbox-shared";

export function InboxComposerSendSuccessCrmCreate({
  following,
  createCrmHoy,
  createCrmTomorrow,
}: {
  following: boolean;
  createCrmHoy: () => void;
  createCrmTomorrow: () => void;
}) {
  return (
    <>
      <button
        type="button"
        className={btn}
        title="Crear seguimiento CRM para hoy y asignártelo (tecla T)"
        disabled={following}
        onClick={createCrmHoy}
      >
        {following ? "…" : "CRM hoy"}
      </button>
      <button
        type="button"
        className={btn}
        title="Crear seguimiento CRM para mañana y asignártelo (tecla N)"
        disabled={following}
        onClick={createCrmTomorrow}
      >
        {following ? "…" : "CRM mañana"}
      </button>
    </>
  );
}