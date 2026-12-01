"use client";

import type { InboxScreenLayoutProps } from "@/components/panel/inbox-screen-layout";
import { buildInboxScreenLayoutProps } from "@/components/panel/use-inbox-screen-layout-props";
import { useInboxScreenControllerSlices } from "@/components/panel/use-inbox-screen-controller-slices";
import type { UseInboxScreenControllerInput } from "@/components/panel/use-inbox-screen-controller-props";

export type { UseInboxScreenControllerInput } from "@/components/panel/use-inbox-screen-controller-props";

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