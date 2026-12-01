"use client";

import type {
  BuildInboxScreenToolbarNoticesInput,
  BuildInboxScreenToolbarNoticesOutput,
} from "@/components/panel/build-inbox-screen-layout-toolbar-notices-types";

export type {
  BuildInboxScreenToolbarNoticesInput,
  BuildInboxScreenToolbarNoticesOutput,
} from "@/components/panel/build-inbox-screen-layout-toolbar-notices-types";

export function buildInboxScreenToolbarNotices({
  roleLabel,
  session,
  navigation,
  activeThread,
}: BuildInboxScreenToolbarNoticesInput): BuildInboxScreenToolbarNoticesOutput {
  const { actions } = session;

  return {
    toolbar: {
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
    },
    notices: {
      feedbackError: activeThread.feedbackError,
      feedbackOk: activeThread.feedbackOk,
      feedbackOkIsWarn: activeThread.feedbackOkIsWarn,
      sendHasError: Boolean(actions.sendState.error),
      sendHasOk: Boolean(actions.sendState.ok),
      queueNotice: session.queueNotice,
      setQueueNotice: session.setQueueNotice,
      arrivalNotice: navigation.arrivalNotice,
      setArrivalNotice: navigation.setArrivalNotice,
      setFilter: session.setFilter,
      openConversation: navigation.openConversation,
    },
  };
}