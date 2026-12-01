import type { BuildInboxScreenLayoutThreadComposerInput } from "@/components/panel/build-inbox-screen-layout-thread-composer";

type Input = Pick<
  BuildInboxScreenLayoutThreadComposerInput,
  "businessPhoneLabel" | "templates" | "quickReplies" | "activeThread"
>;

export function inboxThreadComposerActiveFields({ businessPhoneLabel = "", templates = [], quickReplies = [], activeThread }: Input) {
  return {
    threadQuery: activeThread.threadQuery,
    setThreadQuery: activeThread.setThreadQuery,
    failedCount: activeThread.failedCount,
    showFailed: activeThread.showFailed,
    setShowFailed: activeThread.setShowFailed,
    threadRef: activeThread.threadRef,
    threadMessages: activeThread.threadMessages,
    brokenMediaIds: activeThread.brokenMediaIds,
    setBrokenMediaIds: activeThread.setBrokenMediaIds,
    copyMessageBody: activeThread.copyMessageBody,
    copiedMsgId: activeThread.copiedMsgId,
    withinCustomerWindow: activeThread.withinCustomerWindow,
    customerWindow: activeThread.customerWindow,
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
  };
}