"use client";

import { inboxDeliveryMark } from "@/components/panel/inbox-delivery-mark";
import type { InboxThreadComposerProps } from "@/components/panel/inbox-thread-props-composer";
import type { useInboxScreenActiveThread } from "@/components/panel/use-inbox-screen-active-thread";
import type { useInboxScreenSession } from "@/components/panel/use-inbox-screen-session";
import { type InboxQuickReply } from "@/lib/inbox-quick-replies";
import { type InboxTemplateOption } from "@/server/whatsapp-inbox-actions";

type Session = ReturnType<typeof useInboxScreenSession>;
type ActiveThread = ReturnType<typeof useInboxScreenActiveThread>;

export type BuildInboxScreenLayoutThreadComposerInput = {
  businessPhoneLabel?: string;
  templates?: InboxTemplateOption[];
  quickReplies?: InboxQuickReply[];
  session: Session;
  activeThread: ActiveThread;
};

export function buildInboxScreenLayoutThreadComposer({
  businessPhoneLabel = "",
  templates = [],
  quickReplies = [],
  session,
  activeThread,
}: BuildInboxScreenLayoutThreadComposerInput): InboxThreadComposerProps {
  const { actions } = session;

  return {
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
  };
}
