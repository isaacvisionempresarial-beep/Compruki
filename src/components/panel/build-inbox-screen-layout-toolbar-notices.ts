"use client";

import type { InboxScreenLayoutProps } from "@/components/panel/inbox-screen-layout";
import type { useInboxScreenActiveThread } from "@/components/panel/use-inbox-screen-active-thread";
import type { useInboxScreenNavigation } from "@/components/panel/use-inbox-screen-navigation";
import type { useInboxScreenSession } from "@/components/panel/use-inbox-screen-session";

type Session = ReturnType<typeof useInboxScreenSession>;
type Navigation = ReturnType<typeof useInboxScreenNavigation>;
type ActiveThread = ReturnType<typeof useInboxScreenActiveThread>;

export type BuildInboxScreenToolbarNoticesInput = {
  roleLabel: string;
  session: Session;
  navigation: Navigation;
  activeThread: ActiveThread;
};

export function buildInboxScreenToolbarNotices({
  roleLabel,
  session,
  navigation,
  activeThread,
}: BuildInboxScreenToolbarNoticesInput): Pick<InboxScreenLayoutProps, "toolbar" | "notices"> {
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