import type { BuildInboxScreenLayoutThreadCrmInput } from "@/components/panel/build-inbox-screen-layout-thread-crm-types";

export function inboxThreadCrmActiveFields({
  activeThread,
}: Pick<BuildInboxScreenLayoutThreadCrmInput, "activeThread">) {
  return {
    copyActivePhone: activeThread.copyActivePhone,
    phoneCopied: activeThread.phoneCopied,
    activeFollowup: activeThread.activeFollowup,
    createCrmHoy: activeThread.createCrmHoy,
    createCrmTomorrow: activeThread.createCrmTomorrow,
    contextReady: activeThread.contextReady,
    shownOrders: activeThread.shownOrders,
    extraOrders: activeThread.extraOrders,
    phoneKey: activeThread.phoneKey,
    openFollowups: activeThread.openFollowups,
    cycleCrmFollowup: activeThread.cycleCrmFollowup,
    advanceActiveCrmStage: activeThread.advanceActiveCrmStage,
    snoozeActiveCrm: activeThread.snoozeActiveCrm,
    markActiveCrmHigh: activeThread.markActiveCrmHigh,
  };
}