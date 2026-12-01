"use client";

import { buildInboxScreenActiveTemplatesCrmInput } from "@/components/panel/use-inbox-screen-active-templates-crm-input";
import { buildInboxScreenActiveThreadUiFromParts } from "@/components/panel/use-inbox-screen-active-thread-ui-from-parts";
import { pickInboxActiveThreadPassthrough } from "@/components/panel/use-inbox-screen-active-thread-passthrough";
import { useInboxScreenActiveContext } from "@/components/panel/use-inbox-screen-active-context";
import { useInboxScreenActiveTemplatesCrm } from "@/components/panel/use-inbox-screen-active-templates-crm";
import { useInboxScreenActiveThreadUi } from "@/components/panel/use-inbox-screen-active-thread-ui";
import type { UseInboxScreenActiveThreadInput } from "@/components/panel/use-inbox-screen-active-thread-types";

export type { UseInboxScreenActiveThreadInput } from "@/components/panel/use-inbox-screen-active-thread-types";

export function useInboxScreenActiveThread(input: UseInboxScreenActiveThreadInput) {
  const context = useInboxScreenActiveContext({
    conversations: input.conversations,
    activeId: input.activeId,
    bundle: input.bundle,
    crmFocusId: input.crmFocusId,
    setCrmFocusId: input.setCrmFocusId,
  });

  const templatesCrm = useInboxScreenActiveTemplatesCrm(
    buildInboxScreenActiveTemplatesCrmInput({
      input,
      active: context.active,
      activeFollowup: context.activeFollowup,
    }),
  );

  const threadUi = useInboxScreenActiveThreadUi(
    buildInboxScreenActiveThreadUiFromParts({
      input,
      active: context.active,
      activeFollowup: context.activeFollowup,
      createCrmHoy: templatesCrm.createCrmHoy,
      createCrmTomorrow: templatesCrm.createCrmTomorrow,
      advanceActiveCrmStage: templatesCrm.advanceActiveCrmStage,
      markActiveCrmHigh: templatesCrm.markActiveCrmHigh,
      snoozeActiveCrm: templatesCrm.snoozeActiveCrm,
    }),
  );

  return {
    ...context,
    ...templatesCrm,
    ...threadUi,
    ...pickInboxActiveThreadPassthrough(input),
  };
}
