"use client";

import { InboxThreadActive } from "@/components/panel/inbox-thread-active";
import { InboxThreadEmpty } from "@/components/panel/inbox-thread-empty";
import type { InboxThreadPanelProps } from "@/components/panel/inbox-thread-props";
import { cx } from "@/lib/cx";

export function InboxThreadPanel({
  activeId,
  mobilePane,
  active,
  ...body
}: InboxThreadPanelProps) {
  return (
    <section
      className={cx(
        "elevate-1 min-h-0 flex-col overflow-hidden rounded-[12px] border border-line bg-card",
        !activeId || mobilePane === "list" ? "hidden lg:flex" : "flex",
      )}
    >
      {!active ? (
        <InboxThreadEmpty />
      ) : (
        <InboxThreadActive active={active} {...body} />
      )}
    </section>
  );
}