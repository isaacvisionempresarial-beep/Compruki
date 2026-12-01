"use client";

import { buildInboxScreenLayoutThreadComposer } from "@/components/panel/build-inbox-screen-layout-thread-composer";
import { buildInboxScreenLayoutThreadCrm } from "@/components/panel/build-inbox-screen-layout-thread-crm";
import type { BuildInboxScreenLayoutThreadInput } from "@/components/panel/build-inbox-screen-layout-thread-types";
import type { InboxScreenLayoutProps } from "@/components/panel/inbox-screen-layout";

export type { BuildInboxScreenLayoutThreadInput } from "@/components/panel/build-inbox-screen-layout-thread-types";

export function buildInboxScreenLayoutThread({
  actorUserId,
  assignees,
  businessPhoneLabel = "",
  templates = [],
  quickReplies = [],
  session,
  navigation,
  activeThread,
}: BuildInboxScreenLayoutThreadInput): Pick<InboxScreenLayoutProps, "thread"> {
  return {
    thread: {
      activeId: session.activeId,
      mobilePane: session.mobilePane,
      active: activeThread.active,
      ...buildInboxScreenLayoutThreadCrm({
        actorUserId,
        assignees,
        session,
        navigation,
        activeThread,
      }),
      ...buildInboxScreenLayoutThreadComposer({
        businessPhoneLabel,
        templates,
        quickReplies,
        session,
        activeThread,
      }),
    },
  };
}
