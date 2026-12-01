"use client";

import type { InboxCrmStripEmptyProps } from "@/components/panel/inbox-crm-strip-empty-props";

const linkBtn = "font-semibold text-ink underline-offset-2 hover:underline";

export function InboxCrmStripEmptyCreate({
  following,
  createCrmHoy,
  createCrmTomorrow,
}: Pick<InboxCrmStripEmptyProps, "following" | "createCrmHoy" | "createCrmTomorrow">) {
  return (
    <>
      <button
        type="button"
        className={linkBtn}
        title="Crear seguimiento para hoy (tecla T)"
        disabled={following}
        onClick={createCrmHoy}
      >
        {following ? "…" : "Hoy"}
      </button>
      <button
        type="button"
        className={linkBtn}
        title="Crear seguimiento para mañana (tecla N)"
        disabled={following}
        onClick={createCrmTomorrow}
      >
        {following ? "…" : "Mañana"}
      </button>
    </>
  );
}
