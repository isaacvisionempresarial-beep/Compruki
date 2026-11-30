"use client";

import type { ComponentProps } from "react";
import { InboxConversationAside } from "@/components/panel/inbox-aside";
import {
  InboxScreenNotices,
  InboxScreenToolbar,
} from "@/components/panel/inbox-screen-chrome";
import { InboxThreadPanel } from "@/components/panel/inbox-thread";
import type { InboxThreadPanelProps } from "@/components/panel/inbox-thread-props";

export type InboxScreenLayoutProps = {
  toolbar: ComponentProps<typeof InboxScreenToolbar>;
  notices: ComponentProps<typeof InboxScreenNotices>;
  aside: ComponentProps<typeof InboxConversationAside>;
  thread: InboxThreadPanelProps;
};

export function InboxScreenLayout({ toolbar, notices, aside, thread }: InboxScreenLayoutProps) {
  return (
    <div className="mx-auto flex max-w-[1240px] flex-col gap-2 pb-6">
      <InboxScreenToolbar {...toolbar} />
      <InboxScreenNotices {...notices} />
      <div className="grid min-h-[min(78vh,42rem)] gap-2 lg:grid-cols-[220px_minmax(0,1fr)]">
        <InboxConversationAside {...aside} />
        <InboxThreadPanel {...thread} />
      </div>
    </div>
  );
}