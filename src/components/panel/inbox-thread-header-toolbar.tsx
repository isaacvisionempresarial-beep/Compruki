"use client";

import { InboxThreadHeaderToolbarBody } from "@/components/panel/inbox-thread-header-toolbar-body";
import type { InboxThreadHeaderToolbarProps } from "@/components/panel/inbox-thread-header-toolbar-props";

export function InboxThreadHeaderToolbar(props: InboxThreadHeaderToolbarProps) {
  return <InboxThreadHeaderToolbarBody {...props} />;
}