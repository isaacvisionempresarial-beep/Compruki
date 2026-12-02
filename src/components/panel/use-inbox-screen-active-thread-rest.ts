"use client";

import { buildInboxScreenActiveTemplatesCrmInput } from "@/components/panel/use-inbox-screen-active-templates-crm-input";
import { buildInboxScreenActiveThreadUiFromParts } from "@/components/panel/use-inbox-screen-active-thread-ui-from-parts";
import type { useInboxScreenActiveContext } from "@/components/panel/use-inbox-screen-active-context";
import { useInboxScreenActiveTemplatesCrm } from "@/components/panel/use-inbox-screen-active-templates-crm";
import { useInboxScreenActiveThreadUi } from "@/components/panel/use-inbox-screen-active-thread-ui";
import type { UseInboxScreenActiveThreadInput } from "@/components/panel/use-inbox-screen-active-thread-types";

export function useInboxScreenActiveThreadRest(input: UseInboxScreenActiveThreadInput, context: ReturnType<typeof useInboxScreenActiveContext>) {
  const templatesCrm = useInboxScreenActiveTemplatesCrm(buildInboxScreenActiveTemplatesCrmInput({ input, active: context.active, activeFollowup: context.activeFollowup }));
  const { createCrmHoy, createCrmTomorrow, advanceActiveCrmStage, markActiveCrmHigh, snoozeActiveCrm } = templatesCrm;
  const threadUi = useInboxScreenActiveThreadUi(buildInboxScreenActiveThreadUiFromParts({ input, active: context.active, activeFollowup: context.activeFollowup, createCrmHoy, createCrmTomorrow, advanceActiveCrmStage, markActiveCrmHigh, snoozeActiveCrm }));
  return { ...templatesCrm, ...threadUi };
}
