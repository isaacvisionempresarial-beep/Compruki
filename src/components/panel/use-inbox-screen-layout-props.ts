"use client";

import { buildInboxScreenAsideThread } from "@/components/panel/build-inbox-screen-layout-aside-thread";
import { buildInboxScreenToolbarNotices } from "@/components/panel/build-inbox-screen-layout-toolbar-notices";
import type { InboxScreenLayoutProps } from "@/components/panel/inbox-screen-layout";
import type { useInboxScreenActiveThread } from "@/components/panel/use-inbox-screen-active-thread";
import type { useInboxScreenNavigation } from "@/components/panel/use-inbox-screen-navigation";
import type { useInboxScreenSession } from "@/components/panel/use-inbox-screen-session";
import type { InboxQuickReply } from "@/lib/inbox-quick-replies";
import type { InboxAssignee, InboxTemplateOption } from "@/server/whatsapp-inbox-actions";

type Session = ReturnType<typeof useInboxScreenSession>;
type Navigation = ReturnType<typeof useInboxScreenNavigation>;
type ActiveThread = ReturnType<typeof useInboxScreenActiveThread>;

export type BuildInboxScreenLayoutPropsInput = {
  roleLabel: string;
  actorUserId: string;
  assignees: InboxAssignee[];
  businessPhoneLabel?: string;
  templates?: InboxTemplateOption[];
  quickReplies?: InboxQuickReply[];
  session: Session;
  navigation: Navigation;
  activeThread: ActiveThread;
};

export function buildInboxScreenLayoutProps(
  input: BuildInboxScreenLayoutPropsInput,
): InboxScreenLayoutProps {
  const { session, navigation, activeThread } = input;
  const chrome = buildInboxScreenToolbarNotices({ roleLabel: input.roleLabel, session, navigation, activeThread });
  const panes = buildInboxScreenAsideThread({
    actorUserId: input.actorUserId,
    assignees: input.assignees,
    businessPhoneLabel: input.businessPhoneLabel,
    templates: input.templates,
    quickReplies: input.quickReplies,
    session, navigation, activeThread,
  });

  return { ...chrome, ...panes };
}