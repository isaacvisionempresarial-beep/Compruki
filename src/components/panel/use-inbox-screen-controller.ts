"use client";

import type { InboxScreenLayoutProps } from "@/components/panel/inbox-screen-layout";
import { buildInboxScreenLayoutProps } from "@/components/panel/use-inbox-screen-layout-props";
import { useInboxScreenControllerSlices } from "@/components/panel/use-inbox-screen-controller-slices";
import { type InboxQuickReply } from "@/lib/inbox-quick-replies";
import {
  type InboxFilterBadgeCounts,
  type InboxAssignee,
  type InboxTemplateOption,
} from "@/server/whatsapp-inbox-actions";
import type { InboxConversation, InboxMessage } from "@/server/whatsapp-inbox";
import {
  type PhoneFollowupChip,
  type PhoneOrderChip,
} from "@/lib/crm-contacts";
import {
  type InboxFilterId as FilterId,
} from "@/lib/inbox-shared";

export type UseInboxScreenControllerInput = {
  initialConversations: InboxConversation[];
  initialActiveId: string | null;
  initialMessages: InboxMessage[];
  initialActiveOrders?: PhoneOrderChip[];
  initialActiveOrderExtra?: number;
  initialActiveFollowup?: PhoneFollowupChip | null;
  initialActiveFollowups?: PhoneFollowupChip[];
  initialCrmById?: Record<string, PhoneFollowupChip>;
  assignees: InboxAssignee[];
  templates?: InboxTemplateOption[];
  actorUserId: string;
  roleLabel: string;
  bootError: string | null;
  businessPhoneLabel?: string;
  initialFilter?: FilterId;
  filterBadges?: InboxFilterBadgeCounts | null;
  quickReplies?: InboxQuickReply[];
};

export function useInboxScreenController({
  roleLabel,
  businessPhoneLabel = "",
  quickReplies = [],
  ...sliceInput
}: UseInboxScreenControllerInput): InboxScreenLayoutProps {
  const { session, navigation, activeThread } = useInboxScreenControllerSlices(sliceInput);

  return buildInboxScreenLayoutProps({
    roleLabel,
    actorUserId: sliceInput.actorUserId,
    assignees: sliceInput.assignees,
    businessPhoneLabel,
    templates: sliceInput.templates,
    quickReplies,
    session,
    navigation,
    activeThread,
  });
}