"use client";

import { cx } from "@/lib/cx";
import { InboxAsideShellPanes } from "@/components/panel/inbox-aside-shell-panes";
import type { InboxConversationAsideProps } from "@/components/panel/inbox-aside-props";

export function InboxConversationAsideShell({ activeId, mobilePane, ...paneProps }: InboxConversationAsideProps) {
  return (
    <aside
      className={cx(
        "elevate-1 min-h-0 flex-col overflow-hidden rounded-[12px] border border-line bg-card",
        activeId && mobilePane === "thread" ? "hidden lg:flex" : "flex",
      )}
    >
      <InboxAsideShellPanes activeId={activeId} mobilePane={mobilePane} {...paneProps} />
    </aside>
  );
}