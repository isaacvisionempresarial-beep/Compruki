"use client";

import { InboxThreadHeaderFollowForm } from "@/components/panel/inbox-thread-header-follow-form";
import type { InboxThreadHeaderFollowProps } from "@/components/panel/inbox-thread-header-follow-props";

export function InboxThreadHeaderFollow({ active, followAction, following }: InboxThreadHeaderFollowProps) {
  return (
    <details className="rounded-[6px] border border-line/80 bg-subtle/40 px-1.5 py-1">
      <summary className="cursor-pointer text-[11px] font-semibold text-ink">
        + Seguimiento CRM
        <span className="ml-1 font-normal text-muted">(T = hoy · N = mañana)</span>
      </summary>
      <InboxThreadHeaderFollowForm active={active} followAction={followAction} following={following} />
    </details>
  );
}