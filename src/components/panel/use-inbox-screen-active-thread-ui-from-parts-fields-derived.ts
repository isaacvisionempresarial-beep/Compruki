import type { UseInboxScreenActiveThreadUiInput } from "@/components/panel/use-inbox-screen-active-thread-ui-types";
import type { BuildInboxScreenActiveThreadUiFromPartsArgs } from "@/components/panel/use-inbox-screen-active-thread-ui-from-parts-args";
import { inboxScreenActiveThreadUiFromInput } from "@/components/panel/use-inbox-screen-active-thread-ui-from-parts-input-derived";

export function buildInboxScreenActiveThreadUiFieldsBody(
  args: BuildInboxScreenActiveThreadUiFromPartsArgs,
): UseInboxScreenActiveThreadUiInput {
  const { input, active, activeFollowup, createCrmHoy, createCrmTomorrow, advanceActiveCrmStage, markActiveCrmHigh, snoozeActiveCrm } = args;
  return {
    ...inboxScreenActiveThreadUiFromInput(input),
    active,
    activeFollowup,
    createCrmHoy,
    createCrmTomorrow,
    advanceActiveCrmStage,
    markActiveCrmHigh,
    snoozeActiveCrm,
  };
}