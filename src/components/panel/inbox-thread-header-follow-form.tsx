"use client";

import { inboxBtnDark as btnDark } from "@/lib/inbox-shared";
import { InboxThreadHeaderFollowFormFields } from "@/components/panel/inbox-thread-header-follow-form-fields";
import type { InboxThreadHeaderFollowProps } from "@/components/panel/inbox-thread-header-follow-props";

export function InboxThreadHeaderFollowForm({ active, followAction, following }: InboxThreadHeaderFollowProps) {
  return (
    <form action={followAction} className="mt-1 flex min-w-0 flex-wrap items-center gap-1">
      <InboxThreadHeaderFollowFormFields active={active} following={following} />
      <button type="submit" disabled={following} className={btnDark} title="Crear seguimiento (te asigna a ti)">{following ? "…" : "Crear"}</button>
    </form>
  );
}
