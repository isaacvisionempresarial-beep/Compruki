"use client";

import { InboxConversationAsideShell } from "@/components/panel/inbox-aside-shell";
import type { InboxConversationAsideProps } from "@/components/panel/inbox-aside-props";

export function InboxConversationAside(props: InboxConversationAsideProps) {
  return <InboxConversationAsideShell {...props} />;
}