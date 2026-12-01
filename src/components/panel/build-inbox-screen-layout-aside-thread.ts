"use client";

import { buildInboxScreenLayoutAside } from "@/components/panel/build-inbox-screen-layout-aside";
import { buildInboxScreenLayoutThread } from "@/components/panel/build-inbox-screen-layout-thread";
import type { InboxScreenLayoutProps } from "@/components/panel/inbox-screen-layout";
import type { useInboxScreenActiveThread } from "@/components/panel/use-inbox-screen-active-thread";
import type { useInboxScreenNavigation } from "@/components/panel/use-inbox-screen-navigation";
import type { useInboxScreenSession } from "@/components/panel/use-inbox-screen-session";
import type { InboxQuickReply } from "@/lib/inbox-quick-replies";
import type { InboxAssignee, InboxTemplateOption } from "@/server/whatsapp-inbox-actions";

export type BuildInboxScreenAsideThreadInput = {
  actorUserId: string; assignees: InboxAssignee[]; businessPhoneLabel?: string; templates?: InboxTemplateOption[]; quickReplies?: InboxQuickReply[];
  session: ReturnType<typeof useInboxScreenSession>; navigation: ReturnType<typeof useInboxScreenNavigation>; activeThread: ReturnType<typeof useInboxScreenActiveThread>;
};

export function buildInboxScreenAsideThread({ session, navigation, activeThread, ...rest }: BuildInboxScreenAsideThreadInput): Pick<InboxScreenLayoutProps, "aside" | "thread"> {
  return {
    ...buildInboxScreenLayoutAside({ session, navigation }),
    ...buildInboxScreenLayoutThread({ ...rest, session, navigation, activeThread }),
  };
}
