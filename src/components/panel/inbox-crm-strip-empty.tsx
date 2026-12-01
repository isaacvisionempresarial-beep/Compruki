"use client";

import { InboxCrmStripEmptyCreate } from "@/components/panel/inbox-crm-strip-empty-create";
import { InboxCrmStripOrderLinks } from "@/components/panel/inbox-crm-strip-order-links";
import type { InboxCrmStripEmptyProps } from "@/components/panel/inbox-crm-strip-empty-props";

export function InboxCrmStripEmpty({
  shownOrders,
  extraOrders,
  phoneKey,
  following,
  createCrmHoy,
  createCrmTomorrow,
}: InboxCrmStripEmptyProps) {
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
      <InboxCrmStripEmptyCreate
        following={following}
        createCrmHoy={createCrmHoy}
        createCrmTomorrow={createCrmTomorrow}
      />
    </div>
  );
}
