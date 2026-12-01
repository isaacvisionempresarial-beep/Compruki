"use client";

import { buildInboxScreenLayoutThreadComposer } from "@/components/panel/build-inbox-screen-layout-thread-composer";
import { buildInboxScreenLayoutThreadCrm } from "@/components/panel/build-inbox-screen-layout-thread-crm";
import type { InboxScreenLayoutProps } from "@/components/panel/inbox-screen-layout";
import type { useInboxScreenActiveThread } from "@/components/panel/use-inbox-screen-active-thread";
import type { useInboxScreenNavigation } from "@/components/panel/use-inbox-screen-navigation";
import type { useInboxScreenSession } from "@/components/panel/use-inbox-screen-session";
import { type InboxQuickReply } from "@/lib/inbox-quick-replies";
import { type InboxAssignee, type InboxTemplateOption } from "@/server/whatsapp-inbox-actions";

type Session = ReturnType<typeof useInboxScreenSession>;
type Navigation = ReturnType<typeof useInboxScreenNavigation>;
type ActiveThread = ReturnType<typeof useInboxScreenActiveThread>;

export type BuildInboxScreenLayoutThreadInput = {
  actorUserId: string;
  assignees: InboxAssignee[];
  businessPhoneLabel?: string;
  templates?: InboxTemplateOption[];
  quickReplies?: InboxQuickReply[];
  session: Session;
  navigation: Navigation;
  activeThread: ActiveThread;
};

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
