"use client";

import { cx } from "@/lib/cx";
import { inboxCtrl as ctrl } from "@/lib/inbox-shared";
import type { InboxConversation } from "@/server/whatsapp-inbox";

export function InboxThreadHeaderToolbarPipelineFormStatus({
  active,
  staging,
}: {
  active: InboxConversation;
  staging: boolean;
}) {
  return (
    <select
      name="status"
      defaultValue={active.status}
      key={`${active.id}-st-${active.status}`}
      aria-label="Estado"
      title="Estado del chat"
      disabled={staging}
      className={cx(ctrl, "w-[5.2rem]")}
      onChange={(event) => event.currentTarget.form?.requestSubmit()}
    >
      <option value="open">Abierta</option>
      <option value="pending">Pendiente</option>
      <option value="closed">Cerrada</option>
    </select>
  );
}
