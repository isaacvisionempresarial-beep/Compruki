"use client";

import { InboxCrmStripActive } from "@/components/panel/inbox-crm-strip-active";
import { InboxCrmStripEmpty } from "@/components/panel/inbox-crm-strip-empty";
import type { InboxCrmStripProps } from "@/components/panel/inbox-crm-strip-types";

export type { InboxCrmStripProps } from "@/components/panel/inbox-crm-strip-types";

export function InboxCrmStrip(props: InboxCrmStripProps) {
  const { contextReady, activeFollowup } = props;
  return (
    <div className="shrink-0 border-b border-line px-2 py-1.5 text-[11px] leading-4">
      {!contextReady ? (
        <p className="text-muted">…</p>
      ) : activeFollowup ? (
        <InboxCrmStripActive {...props} activeFollowup={activeFollowup} />
      ) : (
        <InboxCrmStripEmpty
          shownOrders={props.shownOrders}
          extraOrders={props.extraOrders}
          phoneKey={props.phoneKey}
          following={props.following}
          createCrmHoy={props.createCrmHoy}
          createCrmTomorrow={props.createCrmTomorrow}
        />
      )}
    </div>
  );
}
