import type { InboxThreadActionFn } from "@/components/panel/inbox-thread-shared";
import type { InboxConversation } from "@/server/whatsapp-inbox";

export type InboxThreadHeaderFollowProps = {
  active: InboxConversation;
  followAction: InboxThreadActionFn;
  following: boolean;
};