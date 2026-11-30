"use client";

import type { PhoneOrderChip } from "@/lib/crm-contacts";
import { InboxCrmStripOrderLinks } from "@/components/panel/inbox-crm-strip-order-links";

export function InboxCrmStripEmpty({
  shownOrders,
  extraOrders,
  phoneKey,
  following,
  createCrmHoy,
  createCrmTomorrow,
}: {
  shownOrders: PhoneOrderChip[];
  extraOrders: number;
  phoneKey: string;
  following: boolean;
  createCrmHoy: () => void;
  createCrmTomorrow: () => void;
}) {
  return (
    <div className="flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1">
      {shownOrders.length === 0 ? (
        <span className="text-muted">Sin pedidos</span>
      ) : (
        <InboxCrmStripOrderLinks
          shownOrders={shownOrders}
          extraOrders={extraOrders}
          phoneKey={phoneKey}
        />
      )}
      <span className="text-muted">·</span>
      <span className="text-muted">Sin CRM</span>
      <button
        type="button"
        className="font-semibold text-ink underline-offset-2 hover:underline"
        title="Crear seguimiento para hoy (tecla T)"
        disabled={following}
        onClick={createCrmHoy}
      >
        {following ? "…" : "Hoy"}
      </button>
      <button
        type="button"
        className="font-semibold text-ink underline-offset-2 hover:underline"
        title="Crear seguimiento para mañana (tecla N)"
        disabled={following}
        onClick={createCrmTomorrow}
      >
        {following ? "…" : "Mañana"}
      </button>
    </div>
  );
}