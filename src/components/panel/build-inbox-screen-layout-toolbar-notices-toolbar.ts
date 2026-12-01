import type {
  BuildInboxScreenToolbarNoticesInput,
  BuildInboxScreenToolbarNoticesOutput,
} from "@/components/panel/build-inbox-screen-layout-toolbar-notices-types";

export function buildInboxScreenToolbar({
  roleLabel,
  session,
  navigation,
}: Pick<
  BuildInboxScreenToolbarNoticesInput,
  "roleLabel" | "session" | "navigation"
>): BuildInboxScreenToolbarNoticesOutput["toolbar"] {
  return {
    roleLabel,
    navIsCrm: navigation.navIsCrm,
    crmQueue: navigation.crmQueue,
    replyQueueForUi: navigation.replyQueueForUi,
    filter: session.filter,
    replyFilter: navigation.replyFilter,
    prevReply: navigation.prevReply,
    openPrevReply: navigation.openPrevReply,
    openNextReply: navigation.openNextReply,
    openNextCrm: navigation.openNextCrm,
    chimeMuted: navigation.chimeMuted,
    setChimeMuted: navigation.setChimeMuted,
    notifyOffer: navigation.notifyOffer,
    setNotifyOffer: navigation.setNotifyOffer,
  };
}
