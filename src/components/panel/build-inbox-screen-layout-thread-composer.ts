"use client";

import { buildInboxScreenLayoutThreadComposerFields } from "@/components/panel/build-inbox-screen-layout-thread-composer-fields";
import type { InboxThreadComposerProps } from "@/components/panel/inbox-thread-props-composer";
import type { useInboxScreenActiveThread } from "@/components/panel/use-inbox-screen-active-thread";
import type { useInboxScreenSession } from "@/components/panel/use-inbox-screen-session";
import { type InboxQuickReply } from "@/lib/inbox-quick-replies";
import { type InboxTemplateOption } from "@/server/whatsapp-inbox-actions";

type Session = ReturnType<typeof useInboxScreenSession>;
type ActiveThread = ReturnType<typeof useInboxScreenActiveThread>;

export type BuildInboxScreenLayoutThreadComposerInput = {
  businessPhoneLabel?: string;
  templates?: InboxTemplateOption[];
  quickReplies?: InboxQuickReply[];
  session: Session;
  activeThread: ActiveThread;
};

export function buildInboxScreenLayoutThreadComposer(
  input: BuildInboxScreenLayoutThreadComposerInput,
): InboxThreadComposerProps {
  return buildInboxScreenLayoutThreadComposerFields(input);
}
