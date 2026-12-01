"use client";

import { inboxDeliveryMark } from "@/components/panel/inbox-delivery-mark";
import type { InboxScreenLayoutProps } from "@/components/panel/inbox-screen-layout";
import type { useInboxScreenActiveThread } from "@/components/panel/use-inbox-screen-active-thread";
import type { useInboxScreenNavigation } from "@/components/panel/use-inbox-screen-navigation";
import type { useInboxScreenSession } from "@/components/panel/use-inbox-screen-session";
import { type InboxQuickReply } from "@/lib/inbox-quick-replies";
import { type InboxAssignee, type InboxTemplateOption } from "@/server/whatsapp-inbox-actions";

type Session = ReturnType<typeof useInboxScreenSession>;
type Navigation = ReturnType<typeof useInboxScreenNavigation>;
type ActiveThread = ReturnType<typeof useInboxScreenActiveThread>;

export type BuildInboxScreenLayoutPropsInput = {
  roleLabel: string;
  actorUserId: string;
  assignees: InboxAssignee[];
  businessPhoneLabel?: string;
  templates?: InboxTemplateOption[];
  quickReplies?: InboxQuickReply[];
  session: Session;
  navigation: Navigation;
  activeThread: ActiveThread;
};

export function buildInboxScreenLayoutProps({
  roleLabel,
  actorUserId,
  assignees,
  businessPhoneLabel = "",
  templates = [],
  quickReplies = [],
  session,
  navigation,
  activeThread,
}: BuildInboxScreenLayoutPropsInput): InboxScreenLayoutProps {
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
    aside: {
      activeId: session.activeId,
      mobilePane: session.mobilePane,
      openAction: actions.openAction,
      opening: actions.opening,
      query: session.query,
      setQuery: session.setQuery,
      panelQuery: session.panelQuery,
      filter: session.filter,
      navigateInboxFilter: navigation.navigateInboxFilter,
      filterCounts: navigation.filterCounts,
      stageFilter: session.stageFilter,
      setStageFilter: session.setStageFilter,
      unreadTotal: navigation.unreadTotal,
      readAction: actions.readAction,
      markingRead: actions.markingRead,
      visible: navigation.visible,
      conversations: session.conversations,
      crmById: session.crmById,
      nowTick: navigation.nowTick,
      openConversation: navigation.openConversation,
      assigneeName: navigation.assigneeName,
    },
    thread: {
      activeId: session.activeId,
      mobilePane: session.mobilePane,
      setMobilePane: session.setMobilePane,
      active: activeThread.active,
      renameAction: actions.renameAction,
      renaming: actions.renaming,
      copyActivePhone: activeThread.copyActivePhone,
      phoneCopied: activeThread.phoneCopied,
      assignAction: actions.assignAction,
      assigning: actions.assigning,
      assigneeName: navigation.assigneeName,
      activeFollowup: activeThread.activeFollowup,
      assignees,
      actorUserId,
      takeOverAction: actions.takeOverAction,
      takingOver: actions.takingOver,
      filter: session.filter,
      stageAction: actions.stageAction,
      staging: actions.staging,
      followAction: actions.followAction,
      following: actions.following,
      createCrmHoy: activeThread.createCrmHoy,
      createCrmTomorrow: activeThread.createCrmTomorrow,
      contextReady: activeThread.contextReady,
      shownOrders: activeThread.shownOrders,
      extraOrders: activeThread.extraOrders,
      phoneKey: activeThread.phoneKey,
      openFollowups: activeThread.openFollowups,
      cycleCrmFollowup: activeThread.cycleCrmFollowup,
      crmById: session.crmById,
      crmStageAction: actions.crmStageAction,
      movingCrmStage: actions.movingCrmStage,
      crmTriageAdvanceIntentRef: session.crmTriageAdvanceIntentRef,
      crmNoteAction: actions.crmNoteAction,
      savingCrmNote: actions.savingCrmNote,
      resolveFollowAction: actions.resolveFollowAction,
      resolvingFollow: actions.resolvingFollow,
      crmMetaAction: actions.crmMetaAction,
      savingCrmMeta: actions.savingCrmMeta,
      advanceActiveCrmStage: activeThread.advanceActiveCrmStage,
      snoozeActiveCrm: activeThread.snoozeActiveCrm,
      markActiveCrmHigh: activeThread.markActiveCrmHigh,
      threadQuery: activeThread.threadQuery,
      setThreadQuery: activeThread.setThreadQuery,
      messages: session.messages,
      failedCount: activeThread.failedCount,
      showFailed: activeThread.showFailed,
      setShowFailed: activeThread.setShowFailed,
      threadRef: activeThread.threadRef,
      threadMessages: activeThread.threadMessages,
      brokenMediaIds: activeThread.brokenMediaIds,
      setBrokenMediaIds: activeThread.setBrokenMediaIds,
      copyMessageBody: activeThread.copyMessageBody,
      copiedMsgId: activeThread.copiedMsgId,
      deliveryMark: inboxDeliveryMark,
      withinCustomerWindow: activeThread.withinCustomerWindow,
      customerWindow: activeThread.customerWindow,
      sendAction: actions.sendAction,
      sending: actions.sending,
      sendState: actions.sendState,
      draft: activeThread.draft,
      setDraft: activeThread.setDraft,
      composerKey: activeThread.composerKey,
      composerRef: activeThread.composerRef,
      maybeSignalTyping: activeThread.maybeSignalTyping,
      quickCategory: activeThread.quickCategory,
      setQuickCategory: activeThread.setQuickCategory,
      quickReplyId: activeThread.quickReplyId,
      setQuickReplyId: activeThread.setQuickReplyId,
      quickReplies,
      templates,
      templateKey: activeThread.templateKey,
      setTemplateKey: activeThread.setTemplateKey,
      selectedTemplate: activeThread.selectedTemplate,
      templatePositions: activeThread.templatePositions,
      templateVarValues: activeThread.templateVarValues,
      setTemplateVarValues: activeThread.setTemplateVarValues,
      templateValuesJoined: activeThread.templateValuesJoined,
      businessPhoneLabel,
      draftAction: actions.draftAction,
      drafting: actions.drafting,
      navIsCrm: navigation.navIsCrm,
      nextReply: navigation.nextReply,
      openNextReply: navigation.openNextReply,
    },
  };
}